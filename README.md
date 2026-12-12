# 面向软件工程师的电力电子课程

中文交互式课程，使用原生 HTML、CSS、JavaScript，无构建依赖。

## 本地预览
打开 index.html，或运行 `python3 -m http.server 8000`。

## GitHub Pages
将文件提交到 main 分支根目录。在 Settings → Pages → Build and deployment 选择 Deploy from a branch，选择 main / (root)，保存。

## 新增课程
在 lessons/ 下新增编号 HTML 文件，并在 index.html 添加相对路径链接。公共资源放在 assets/。common.js 当前为第一课专用交互脚本，其他课程无需引用。
