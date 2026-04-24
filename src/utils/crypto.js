import CryptoJS from "crypto-js";

// Generate random AES key
export const generateAESKey = () => {
    return CryptoJS.lib.WordArray.random(16).toString();
};

// Encrypt file content using AES
export const encryptFile = async (file, key) => {
    const arrayBuffer = await file.arrayBuffer();
    const wordArray = CryptoJS.lib.WordArray.create(arrayBuffer);
    const encrypted = CryptoJS.AES.encrypt(wordArray, key).toString();
    return encrypted;
};

// Decrypt AES file
export const decryptFile = (encrypted, key) => {
    const bytes = CryptoJS.AES.decrypt(encrypted, key);
    return bytes.toString(CryptoJS.enc.Utf8);
};
