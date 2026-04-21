import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const RailFenceCipher = () => {
  const [text, setText] = useState('');
  const [key, setKey] = useState(2);
  const [encrypted, setEncrypted] = useState('');
  const [decrypted, setDecrypted] = useState('');

  const encryptRailFence = (text, key) => {
    let rail = new Array(key).fill().map(() => new Array(text.length).fill('\n'));
    let dir_down = false;
    let row = 0, col = 0;

    for (let i = 0; i < text.length; i++) {
      if (row === 0 || row === key - 1) dir_down = !dir_down;
      rail[row][col++] = text[i];
      dir_down ? row++ : row--;
    }

    let result = '';
    for (let i = 0; i < key; i++) {
      for (let j = 0; j < text.length; j++) {
        if (rail[i][j] !== '\n') result += rail[i][j];
      }
    }
    return result;
  };

  const decryptRailFence = (cipher, key) => {
    let rail = new Array(key).fill().map(() => new Array(cipher.length).fill('\n'));
    let dir_down = false;
    let row = 0, col = 0;

    for (let i = 0; i < cipher.length; i++) {
      if (row === 0) dir_down = true;
      if (row === key - 1) dir_down = false;
      rail[row][col++] = '*';
      dir_down ? row++ : row--;
    }

    let index = 0;
    for (let i = 0; i < key; i++) {
      for (let j = 0; j < cipher.length; j++) {
        if (rail[i][j] === '*' && index < cipher.length) {
          rail[i][j] = cipher[index++];
        }
      }
    }

    let result = '';
    row = 0, col = 0;
    dir_down = false;

    for (let i = 0; i < cipher.length; i++) {
      if (row === 0) dir_down = true;
      if (row === key - 1) dir_down = false;
      if (rail[row][col] !== '*') result += rail[row][col++];
      dir_down ? row++ : row--;
    }

    return result;
  };

  const handleEncrypt = () => {
    setEncrypted(encryptRailFence(text, parseInt(key)));
  };

  const handleDecrypt = () => {
    setDecrypted(decryptRailFence(encrypted, parseInt(key)));
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <Card className="p-5 w-96 bg-white shadow-lg rounded-lg">
        <CardContent>
          <Input
            type="text"
            placeholder="Enter text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="mb-4"
          />
          <Input
            type="number"
            placeholder="Key"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            className="mb-4"
          />
          <Button onClick={handleEncrypt} className="mb-2 w-full">Encrypt</Button>
          <Button onClick={handleDecrypt} className="mb-4 w-full">Decrypt</Button>
          {encrypted && <div className="mb-2">Encrypted: {encrypted}</div>}
          {decrypted && <div>Decrypted: {decrypted}</div>}
        </CardContent>
      </Card>
    </div>
  );
};

export default RailFenceCipher;
