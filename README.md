# 面向软件工程师的电力电子课程

中文交互式课程，使用原生 HTML、CSS、JavaScript，无构建依赖。

## 课程结构

- 第一卷（第 1～30 课）：工作问题与物理直觉，按需积累，4～30 课留白。
- 第二卷（第 31～75 课）：45 课核心理论，六阶段，详见[前言](lessons/preface.html#syllabus)。
- 第三卷（第 76 课及以后）：[工程进阶知识地图](lessons/076-digital-power-roadmap.html)及后续专题，不限制课数。

第一卷与第二卷可以并行，无需按编号填满后再进入下一卷。第 0 课是阅读指南，应用背景采用新能源汽车充电桩供电。

## 本地预览
打开 index.html，或运行 `python3 -m http.server 8000`。

## GitHub Pages
将文件提交到 main 分支根目录。在 Settings → Pages → Build and deployment 选择 Deploy from a branch，选择 main / (root)，保存。

## 新增课程
在 lessons/ 下新增编号 HTML 文件，并在 index.html 添加相对路径链接。公共资源放在 assets/。common.js 当前为第一课专用交互脚本，其他课程无需引用。
