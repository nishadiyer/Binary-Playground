import React, { useState } from "react";
import { motion } from "framer-motion";

export default function BaseConverter() {
  const [input, setInput] = useState("");
  const [base, setBase] = useState(10);
  const [bitSize, setBitSize] = useState(8);

  const parseInput = () => {
    if (!input) return null;

    try {
      if (base === 2 && input.length === bitSize) {
        const val = parseInt(input, 2);
        return input[0] === "1" ? val - 2 ** bitSize : val;
      }
      return parseInt(input, base);
    } catch {
      return null;
    }
  };

  const decimal = parseInput();

  const toTwos = (num) => {
    if (num == null) return "-";
    if (num >= 0) return num.toString(2).padStart(bitSize, "0");
    return (2 ** bitSize + num).toString(2);
  };

  const bits = toTwos(decimal).padStart(bitSize, "0").split("");

  const toggleBit = (i) => {
    let newBits = [...bits];
    newBits[i] = newBits[i] === "0" ? "1" : "0";
    const newBinary = newBits.join("");
    setBase(2);
    setInput(newBinary);
  };

  const calc = () => {
    if (decimal == null) return {};

    return {
      bin: decimal.toString(2),
      dec: decimal.toString(10),
      hex: decimal.toString(16).toUpperCase(),
      oct: decimal.toString(8),
      twos: toTwos(decimal),
    };
  };

  const result = calc();

  return (
    <div className="min-h-screen bg-black text-green-400 font-mono flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-[500px] p-6 border border-green-500 rounded-xl shadow-[0_0_20px_rgba(0,255,0,0.3)]"
      >
        <h1 className="text-center text-lg mb-4">🧪 Binary Playground</h1>

        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter value..."
          className="w-full p-2 mb-3 bg-black border border-green-500 rounded"
        />

        <select
          value={base}
          onChange={(e) => setBase(Number(e.target.value))}
          className="w-full p-2 mb-3 bg-black border border-green-500 rounded"
        >
          <option value={2}>Binary</option>
          <option value={10}>Decimal</option>
          <option value={16}>Hex</option>
          <option value={8}>Octal</option>
        </select>

        <input
          type="number"
          value={bitSize}
          onChange={(e) => setBitSize(Number(e.target.value))}
          className="w-full p-2 mb-4 bg-black border border-green-500 rounded"
        />

        <div className="mb-4">
          <div className="text-xs mb-1">Bit Editor (click to toggle)</div>
          <div className="flex gap-1 flex-wrap">
            {bits.map((b, i) => (
              <div
                key={i}
                onClick={() => toggleBit(i)}
                className="w-8 h-8 flex items-center justify-center border border-green-500 cursor-pointer hover:bg-green-500 hover:text-black"
              >
                {b}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2 text-sm">
          <div>Binary: {result.bin}</div>
          <div>2's Complement: {result.twos}</div>
          <div>Decimal: {result.dec}</div>
          <div>Hex: {result.hex}</div>
          <div>Octal: {result.oct}</div>
        </div>
      </motion.div>
    </div>
  );
}
