import { useState } from "react";

const Input = (props) => <input className="border p-2 rounded w-full" {...props} />;
const Button = ({ children, ...props }) => (
  <button className="bg-blue-600 text-black px-4 py-2 rounded" {...props}>
    {children}
  </button>
);

export default function CaesarCipher() {
  const [text, setText] = useState("");
  const [shift, setShift] = useState(3);
  const [result, setResult] = useState("");

  const caesarCipher = (str, shift, isEncode) => {
    return str
      .split("")
      .map((char) => {
        if (char.match(/[a-zA-Z]/)) {
          const base = char === char.toUpperCase() ? 65 : 97;
          const newShift = isEncode ? shift : -shift;
          return String.fromCharCode(
            ((char.charCodeAt(0) - base + newShift + 26) % 26) + base
          );
        }
        return char;
      })
      .join("");
  };

  return (
    <div className="ml-100 p-6 max-w-lg mx-auto bg-white rounded-xl shadow-md space-y-4">
      <h1 className="text-xl font-bold text-center">Caesar Cipher</h1>
      <Input
        placeholder="Enter text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <Input
        type="number"
        placeholder="Shift"
        value={shift}
        onChange={(e) => setShift(parseInt(e.target.value) || 0)}
      />
      <div className="justify-center flex space-x-2">
        <Button onClick={() => setResult(caesarCipher(text, shift, true))}>
          Encode
        </Button>
        <Button onClick={() => setResult(caesarCipher(text, shift, false))}>
          Decode
        </Button>
      </div>
      <div className="p-3 bg-blue-200 rounded text-center text-lg font-semibold text-gray-700">{result}</div>
    </div>
  );
}
