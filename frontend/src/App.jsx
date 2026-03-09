import { useState, useEffect } from 'react';

function App() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);

  // ⚠️ 重点：获取当前页面的主机名，动态拼接后端地址
  // 这样你在新电脑上通过局域网 IP 访问前端时，API 请求也会自动指向那个 IP
  const backendUrl = `http://${window.location.hostname}:3001`;

  useEffect(() => {
    fetch(`${backendUrl}/api/files`)
      .then(res => res.json())
      .then(data => {
        setFiles(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching files:', err);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto' }}>
      <h1>🖥️ 配置迁移中心</h1>
      <p>点击下方文件列表进行下载</p>

      {loading ? (
        <p>加载文件中...</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {files.map((file, index) => (
            <li key={index} style={{ 
              padding: '1rem', 
              margin: '0.5rem 0', 
              border: '1px solid #ddd', 
              borderRadius: '8px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <strong>{file.name}</strong>
                <span style={{ color: '#666', marginLeft: '1rem', fontSize: '0.9rem' }}>
                  {file.size}
                </span>
              </div>
              <a 
                href={`${backendUrl}/api/download/${encodeURIComponent(file.name)}`} 
                download
                style={{
                  padding: '8px 16px',
                  backgroundColor: '#007bff',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '4px'
                }}
              >
                下载
              </a>
            </li>
          ))}
          {files.length === 0 && <p>目录下暂无文件。</p>}
        </ul>
      )}
    </div>
  );
}

export default App;