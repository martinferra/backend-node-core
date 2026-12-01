const mongoose = require('mongoose');
const modelFactory = require('./model.factory');
const config = require('../../config/config');

const LogMessageSchema = new mongoose.Schema(
  {
    timestamp: { type: Date, default: Date.now },
    type: { type: String, enum: ['log', 'warning', 'error'], default: 'log' },
    message: String,
  },
  {
    capped: {
      size: config.logMaxSize,
      max: config.logMaxEntries,
    },
  }
);

const LogMessage = modelFactory.registerModelSchema('LogMessage', LogMessageSchema);

async function logMessage(type, message) {
  const model = modelFactory.getModel('LogMessage');
  return model.create({ type, message });
}

module.exports = {
  LogMessage,
  logMessage,
};
