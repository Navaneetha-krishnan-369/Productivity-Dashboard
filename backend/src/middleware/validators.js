import Joi from "joi";

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required()
});

export const reportSchema = Joi.object({
  category: Joi.string().valid("Pothole", "Streetlight", "Garbage", "Water", "Road", "Other").required(),
  lat: Joi.number().min(-90).max(90).required(),
  lng: Joi.number().min(-180).max(180).required(),
  description: Joi.string().max(500).optional()
});