import { useState } from 'react';

const ColumnarTransposition = () => {
  const [plaintext, setPlaintext] = useState('');
  const [key, setKey] = useState('');
  const [ciphertext, setCiphertext] = useState('');
  const [decryptedText, setDecryptedText] = useState('');

  const encryptMessage = (msg, key) => {
    let cipher = "";
    let k_indx = 0;
    const msg_len = msg.length;
    const msg_lst = Array.from(msg);
    const key_lst = Array.from(key).sort();
    const col = key.length;
    const row = Math.ceil(msg_len / col);
    const fill_null = (row * col) - msg_len;

    for (let i = 0; i < fill_null; i++) {
      msg_lst.push('_');
    }

    const matrix = [];
    for (let i = 0; i < msg_lst.length; i += col) {
      matrix.push(msg_lst.slice(i, i + col));
    }

    for (let _ = 0; _ < col; _++) {
      const curr_idx = key.indexOf(key_lst[k_indx]);
      for (const row of matrix) {
        cipher += row[curr_idx];
      }
      k_indx++;
    }

    return cipher;
  };

  const decryptMessage = (cipher, key) => {
    let msg = "";
    let k_indx = 0;
    let msg_indx = 0;
    const msg_len = cipher.length;
    const msg_lst = Array.from(cipher);
    const col = key.length;
    const row = Math.ceil(msg_len / col);
    const key_lst = Array.from(key).sort();
    const dec_cipher = Array.from({ length: row }, () => Array(col).fill(null));

    for (let _ = 0; _ < col; _++) {
      const curr_idx = key.indexOf(key_lst[k_indx]);
      for (let j = 0; j < row; j++) {
        dec_cipher[j][curr_idx] = msg_lst[msg_indx];
        msg_indx++;
      }
      k_indx++;
    }

    msg = dec_cipher.flat().join('');
    const null_count = (msg.match(/_/g) || []).length;

    if (null_count > 0) {
      return msg.slice(0, -null_count);
    }
    return msg;
  };

  const handleEncrypt = () => {
    if (!plaintext || !key) {
      alert('Please enter both plaintext and key');
      return;
    }
    setCiphertext(encryptMessage(plaintext, key));
  };

  const handleDecrypt = () => {
    if (!ciphertext || !key) {
      alert('Please enter both ciphertext and key');
      return;
    }
    setDecryptedText(decryptMessage(ciphertext, key));
  };

  return (
    <div className="flex flex-col items-center gap-4 p-8">
      <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-4">
        <input 
          type="text" 
          placeholder="Plaintext" 
          value={plaintext} 
          onChange={(e) => setPlaintext(e.target.value)} 
          className="border p-2 w-full rounded-lg mb-4"
        />
        <input 
          type="text" 
          placeholder="Key" 
          value={key} 
          onChange={(e) => setKey(e.target.value)} 
          className="border p-2 w-full rounded-lg mb-4"
        />
        <button 
          onClick={handleEncrypt} 
          className="bg-blue-500 text-white p-2 w-full rounded-lg mb-4"
        >
          Encrypt
        </button>
        {ciphertext && <div className="bg-gray-100 p-4 rounded-lg mb-4">Ciphertext: {ciphertext}</div>}
        <button 
          onClick={handleDecrypt} 
          className="bg-green-500 text-white p-2 w-full rounded-lg"
        >
          Decrypt
        </button>
        {decryptedText && <div className="bg-gray-100 p-4 rounded-lg mt-4">Decrypted Text: {decryptedText}</div>}
      </div>
    </div>
  );
};

export default ColumnarTransposition;
