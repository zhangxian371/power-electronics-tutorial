# 面向软件工程师的电力电子课程

中文交互式课程，使用原生 HTML、CSS、JavaScript，无构建依赖。

## 课程结构

- 第一卷（第 1～30 课）：工作问题与物理直觉，按需积累，5～30 课留白。
- 第二卷（第 31～75 课）：45 课核心理论，六阶段，详见[课程大纲](lessons/preface.html#syllabus)。
- 第三卷（第 76 课及以后）：[工程进阶知识地图](lessons/076-digital-power-roadmap.html)及后续专题，不限制课数。

第一卷与第二卷可以并行，无需按编号填满后再进入下一卷。从[课程导读](lessons/preface.html)选择学习路线，书单和仿真见[学习资源](lessons/000-learning-roadmap.html)。课程以新能源汽车充电桩供电为应用背景。

## 本地预览
打开 index.html，或运行 `python3 -m http.server 8000`。

## GitHub Pages
将文件提交到 main 分支根目录。在 Settings → Pages → Build and deployment 选择 Deploy from a branch，选择 main / (root)，保存。

## 新增课程
在 lessons/ 下新增编号 HTML 文件，并在 index.html 添加相对路径链接。公共资源放在 assets/。common.js 当前为第一课专用交互脚本，其他课程无需引用。

首页和第 1～4 课共用 `assets/lab.css` 和 `assets/theme.js`。首页的头图是 `assets/buck-converter.webp`。

第 1、3、4 课沿用首页的 `assets/catalog.css`。新增同版式的课程时，按 `lab.css`、`catalog.css`、`lesson.css` 的顺序加载样式，再用 `defer` 加载 `assets/lesson.js`。目录中的链接需要指向正文中对应的章节或实验 ID。
