/**
 * Validation with Joi for creating new quiz data, the max length of quiz words is set to 100 characters.
 */

const Joi = require("joi");

// Validate the new question data
const newQuestionValidate = Joi.object({
    english: Joi.string()
        .max(100)
        .required()
        .messages({
            "string.base": "English word must be a string.",
            "string.max": "English word max length is 100 characters.",
            "any.required": "English word is required.",
        }),
    finnish: Joi.string()
        .max(100)
        .required()
        .messages({
            "string.base": "Finnish word must be a string.",
            "string.max": "Finnish word max length is 100 characters.",
            "any.required": "Finnish word is required.",
        }),
    wrongChoices: Joi.array()   // Validating the array of strings, as wrongChoices is an array
        .items(
            Joi.string()
                .max(100)
                .required()
                .messages({
                    "string.base": "Each wrong choice must be a string.",
                    "string.max": "Max length of wrong choice words is 100 characters.",
                    "any.required": "A word for each wrong choice is required.",
                })
        )
        .length(2)
        .required()
        .messages({
            "array.base": "Wrong choices must be an array format.",
            "array.length": "Exactly 2 words for wrong choices are required.",
            "any.required": "Wrong choices are required.",
        }),
    tag: Joi.string()
        .required()
        .messages({
            "string.base": "Tag must be a string.",
            "any.required": "Tag is required.",
        }),
});

// Validate part of the data for update
const partialValidate = Joi.object({
    english: Joi.string().max(100).optional().messages({
        "string.base": "English word must be a string.",
        "string.max": "English word max length is 100 characters.",
    }),
    finnish: Joi.string().max(100).optional().messages({
        "string.base": "Finnish word must be a string.",
        "string.max": "Finnish word max length is 100 characters.",
    }),
    wrongChoices: Joi.array()
        .items(
            Joi.string().max(100).optional().messages({
                "string.base": "Each wrong choice must be a string.",
                "string.max": "Max length of wrong choice words is 100 characters.",
            })
        )
        .length(2)
        .optional()
        .messages({
            "array.base": "Wrong choices must be an array format.",
            "array.length": "Exactly 2 words for wrong choices are required.",
        }),
    tag: Joi.string().optional().messages({
        "string.base": "Tag must be a string.",
    }),
}).or("english", "finnish", "wrongChoices", "tag").messages({
    "object.missing": "Provide at least one field for the partial update.",
});

// Validate ID data
const idValidate = Joi.object({
    id: Joi.number().integer().positive().required().messages({
        "number.base": "ID must be a number.",
        "number.integer": "ID must be an integer.",
        "number.positive": "ID must be a positive number.",
        "any.required": "ID is required.",
    }),
});


module.exports = {
    newQuestionValidate,
    partialValidate,
    idValidate,
};
