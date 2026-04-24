import React from 'react';

function FileCard({ file }) {
    return (
        <div className="glass-card file-card-hover" style={{ padding: '20px', transition: 'transform 0.2s' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '15px' }}>
                <div style={{ fontSize: '2rem' }}>📄</div>
                <div style={{ flex: 1, overflow: 'hidden' }}>
                    <h4 style={{ 
                        whiteSpace: 'nowrap', 
                        overflow: 'hidden', 
                        textOverflow: 'ellipsis',
                        marginBottom: '4px' 
                    }}>
                        {file.name}
                    </h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {file.size} • {new Date(file.timestamp).toLocaleDateString()}
                    </p>
                </div>
            </div>
            
            <div style={{ 
                marginTop: '15px', 
                padding: '10px', 
                background: 'rgba(0,0,0,0.2)', 
                borderRadius: '8px',
                fontSize: '0.7rem',
                border: '1px solid var(--border-color)'
            }}>
                <span style={{ color: 'var(--text-muted)' }}>AES Key: </span>
                <code style={{ color: '#10b981' }}>{file.aesKey.substring(0, 16)}...</code>
            </div>

            <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
                <a 
                    href={file.url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    style={{ 
                        flex: 1,
                        textDecoration: 'none',
                        textAlign: 'center',
                        padding: '8px',
                        background: 'var(--primary-color)',
                        color: 'white',
                        borderRadius: '6px',
                        fontSize: '0.875rem',
                        fontWeight: '600'
                    }}
                >
                    Download
                </a>
                <button 
                    style={{ 
                        padding: '8px', 
                        background: 'rgba(255,255,255,0.05)', 
                        border: '1px solid var(--border-color)',
                        fontSize: '0.875rem' 
                    }}
                    onClick={() => alert(`Full AES Key: ${file.aesKey}`)}
                >
                    🔑
                </button>
            </div>
        </div>
    );
}

export default FileCard;
