// src/components/FormField.jsx
import React from 'react';

/**
 * @param {object} props
 * @param {string} props.label - The label for the input field.
 * @param {string} props.id - The ID for the input and label.
 * @param {string} props.type - The type of input (e.g., 'text', 'email', 'password').
 * @param {string} [props.placeholder] - The placeholder text.
 * @param {object} props.register - The register function from react-hook-form.
 * @param {object} [props.error] - The error object for the field from react-hook-form.
 * @param {string} [props.className] - Additional CSS classes for the container div.
 */
function FormField({ label, id, type, placeholder, register, error, className = '' }) {
  return (
    <div className={`mb-4 ${className}`}>
      <label htmlFor={id} className="block text-textDark text-lg font-medium mb-2">
        {label}
      </label>
      {type === 'textarea' ? (
        <textarea
          id={id}
          placeholder={placeholder}
          {...register}
          className={`w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${
            error ? 'border-accent' : ''
          }`}
          rows="4"
        ></textarea>
      ) : (
        <input
          type={type}
          id={id}
          placeholder={placeholder}
          {...register}
          className={`w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${
            error ? 'border-accent' : ''
          }`}
        />
      )}
      {error && <p className="text-accent text-sm mt-1">{error.message}</p>}
    </div>
  );
}

export default FormField;