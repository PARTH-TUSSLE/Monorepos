import React from 'react'

interface PropType {
  placeholder: string
  onChange: ( e: any ) => void
}

function TextInput({ placeholder, onChange }: PropType) {
  return (
    <input
      style={{
        padding: "1rem",
        margin: "1rem",
        border: "1px solid black",
        borderRadius: "1rem",
      }}
      placeholder={placeholder}
      onChange={onChange}
      type="text"
    />
  );
}

export default TextInput
