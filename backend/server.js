const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors()); // 允许跨域请求

// ⚠️ 请在这里填入你想要共享的文件夹的绝对路径
// 例如 Windows: 'C:\\Users\\YourName\\Documents\\Configs'
// 例如 Mac/Linux: '/Users/YourName/Documents/Configs'
const SHARED_DIR = path.join(__dirname, 'shared_files'); 

// 确保目录存在
if (!fs.existsSync(SHARED_DIR)) {
    fs.mkdirSync(SHARED_DIR);
}

// API：获取文件列表
app.get('/api/files', (req, res) => {
    fs.readdir(SHARED_DIR, (err, files) => {
        if (err) {
            return res.status(500).json({ error: '无法读取目录' });
        }

        const fileList = files.map(file => {
            const filePath = path.join(SHARED_DIR, file);
            const stats = fs.statSync(filePath);
            return {
                name: file,
                isDirectory: stats.isDirectory(),
                size: (stats.size / 1024 / 1024).toFixed(2) + ' MB' // 转换为 MB
            };
        }).filter(file => !file.isDirectory); // 为了简单起见，这里只展示文件，过滤掉子文件夹

        res.json(fileList);
    });
});

// API：下载文件
app.get('/api/download/:filename', (req, res) => {
    const fileName = req.params.filename;
    const filePath = path.join(SHARED_DIR, fileName);
    res.download(filePath);
});

// 监听 3001 端口，并绑定到 0.0.0.0 允许局域网访问
const PORT = 3001;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`后端服务已启动！端口: ${PORT}`);
});