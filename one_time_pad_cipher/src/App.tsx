import React, { useState } from 'react';

function OneTimePadCipher() {
  const [plainText, setPlainText] = useState('');
  const [key, setKey] = useState('');
  const [encryptedText, setEncryptedText] = useState('');
  const [decryptedText, setDecryptedText] = useState('');

  const stringEncryption = (text, key) => {
    let cipherText = "";
    let cipher = [];
    for (let i = 0; i < key.length; i++) {
      cipher[i] = text.charCodeAt(i) - 'A'.charCodeAt(0) + key.charCodeAt(i) - 'A'.charCodeAt(0);
    }

    for (let i = 0; i < key.length; i++) {
      if (cipher[i] > 25) {
        cipher[i] = cipher[i] - 26;
      }
    }

    for (let i = 0; i < key.length; i++) {
      let x = cipher[i] + 'A'.charCodeAt(0);
      cipherText += String.fromCharCode(x);
    }

    return cipherText;
  };

  const stringDecryption = (s, key) => {
    let plainText = "";
    let plain = [];
    for (let i = 0; i < key.length; i++) {
      plain[i] = s.charCodeAt(i) - 'A'.charCodeAt(0) - (key.charCodeAt(i) - 'A'.charCodeAt(0));
    }

    for (let i = 0; i < key.length; i++) {
      if (plain[i] < 0) {
        plain[i] = plain[i] + 26;
      }
    }

    for (let i = 0; i < key.length; i++) {
      let x = plain[i] + 'A'.charCodeAt(0);
      plainText += String.fromCharCode(x);
    }

    return plainText;
  };

  const handleEncrypt = () => {
    const upperPlainText = plainText.toUpperCase();
    const upperKey = key.toUpperCase();
    const cipher = stringEncryption(upperPlainText, upperKey);
    setEncryptedText(cipher);
  };

  const handleDecrypt = () => {
    const upperKey = key.toUpperCase();
    const message = stringDecryption(encryptedText, upperKey);
    setDecryptedText(message);
  };

  return (
    <div className="p-4 max-w-md mx-auto border rounded-lg shadow-lg">
      <h1 className="text-2xl font-bold mb-4">One Time Pad Cipher</h1>
      <input 
        type="text" 
        placeholder="Plain Text" 
        className="p-2 border rounded mb-2 w-full" 
        value={plainText} 
        onChange={(e) => setPlainText(e.target.value)}
      />
      <input 
        type="text" 
        placeholder="Key" 
        className="p-2 border rounded mb-2 w-full" 
        value={key} 
        onChange={(e) => setKey(e.target.value)}
      />
      <button className="bg-blue-500 text-white p-2 rounded mb-2 w-full" onClick={handleEncrypt}>Encrypt</button>
      {encryptedText && <p className="mb-2">Encrypted Text: {encryptedText}</p>}
      <button className="bg-green-500 text-white p-2 rounded mb-2 w-full" onClick={handleDecrypt}>Decrypt</button>
      {decryptedText && <p>Decrypted Text: {decryptedText}</p>}
    </div>
  );
}

export default OneTimePadCipher;
