const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  company: { type: String, required: [true, 'Company is required'], trim: true },
  role: { type: String, required: [true, 'Role is required'], trim: true },
  location: { type: String, default: 'Remote' },
  jobType: { type: String, enum: ['Remote', 'Hybrid', 'Onsite'], default: 'Remote' },
  status: { type: String, enum: ['Applied', 'Interview', 'Offer', 'Rejected'], default: 'Applied' },
  appliedDate: { type: Date, default: Date.now },
  jobLink: { type: String, trim: true },
  notes: { type: String, trim: true }
}, { timestamps: true });

module.exports = mongoose.model('Job', jobSchema);