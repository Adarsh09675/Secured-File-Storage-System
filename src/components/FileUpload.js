import React, { useState, useRef } from 'react';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from '../firebase';
import { v4 } from 'uuid';
import { generateAESKey, encryptFile } from '../utils/crypto';

function FileUpload({ onFileUploaded }) {
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const fileInputRef = useRef(null);

    const handleUpload = async () => {
        if (!file) return;
        setUploading(true);

        try {
            const aesKey = generateAESKey();
            const encryptedFile = await encryptFile(file, aesKey);
            const blob = new Blob([encryptedFile]);

            const fileRef = ref(storage, `files/${file.name + v4()}`);
            const snapshot = await uploadBytes(fileRef, blob);
            const url = await getDownloadURL(snapshot.ref);
            onFileUploaded({ 
                url, 
                name: file.name, 
                aesKey,
                timestamp: new Date().toISOString(),
                size: (file.size / 1024).toFixed(2) + ' KB'
            });
            setUploading(false);
            setFile(null);
            alert('File encrypted and uploaded successfully!');
        } catch (error) {
            console.error("Upload failed:", error);
            alert(`Upload failed: ${error.message}`);
            setUploading(false);
        }
    };

    return (
        <div className="glass-card" style={{ padding: '40px', textAlign: 'center', border: '2px dashed var(--border-color)' }}>
            <h3 style={{ marginBottom: '15px' }}>Upload New File</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '25px', fontSize: '0.9rem' }}>
                Your files are encrypted with AES-256 before being sent to the cloud.
            </p>
            
            <input 
                type="file" 
                onChange={(e) => setFile(e.target.files[0])} 
                style={{ display: 'none' }}
                ref={fileInputRef}
            />
            
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' }}>
                <button 
                    onClick={() => fileInputRef.current.click()}
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'var(--text-main)' }}
                >
                    {file ? `Selected: ${file.name}` : 'Choose File'}
                </button>

                {file && (
                    <button onClick={handleUpload} disabled={uploading} style={{ width: '200px' }}>
                        {uploading ? 'Encrypting & Uploading...' : 'Secure Upload'}
                    </button>
                )}
            </div>
        </div>
    );
}

export default FileUpload;
