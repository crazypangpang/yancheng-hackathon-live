# 开放引力 OPC 黑客松大赛 · 盐城站

盐城师范学院校园分享与开放引力 OPC 黑客松宣讲，共 39 页。[在线放映](https://crazypangpang.github.io/yancheng-hackathon-live/)

## 现场放映

双击根目录的 [index.html](index.html) 即可离线放映。图片、二维码、样式和交互脚本均已嵌入，拷贝到现场电脑时只需这一个文件。

- 按 ← / → 翻页，按 F 切换全屏，按 Home 回欢迎页，按 End 直达报名说明。
- 点击底部页码可直接跳页，点击「目录」可跳到校园分享议程。点击赛事照片、推特截图或各页的二维码可放大，按 Esc 关闭。校园分享页可按 N 打开主讲提示。

## 文件与维护

根目录的 `index.html` 用于放映，`src/` 集中了编辑、预览和打包所需的文件。

```text
├── index.html                 离线放映成品，可单独拷走
├── README.md                  放映说明与页码索引
└── src/
    ├── index.html             39 页讲稿内容、奖项表与赛程
    ├── slides.css             布局、颜色与动画
    ├── slides.js              翻页、放大图片与页内交互
    ├── campus.css / campus.js 校园分享页布局与交互
    ├── build.py               生成根目录的放映成品
    └── assets/
        ├── branding/          活动主视觉与单位标识
        ├── photos/            WAIC、智极松现场照片
        ├── screenshots/       Paul Graham 原帖与幼儿园案例截图
        ├── campus/            校园分享用图与视频封面
        └── registration/      领券与赛事交流群二维码
```

修改时可以直接用浏览器打开 [src/index.html](src/index.html)，保存文件后刷新预览。也可以从项目根目录运行 `python3 -m http.server 8765 --bind 127.0.0.1`，访问 [本地源码预览](http://127.0.0.1:8765/src/)。

定稿后，在项目根目录执行以下命令，更新用于分发的 `index.html`。直接编辑根目录文件的改动会在下次打包时被覆盖。

```sh
python3 src/build.py
```

## 放映顺序

| 页码 | 内容 |
| --- | --- |
| 1–3 | 欢迎、赛事封面与校园分享目录 |
| 4–11 | OpenCSG 公司、产品与生态 |
| 12–16 | 黑客松介绍与真实项目案例 |
| 17–25 | WAIC OPC 全国八强作品 |
| 26–32 | 选题、参赛方式、赛程、奖金、Token 与课程 |
| 33–38 | 盐城 OPC 社区、实习与合作 |
| 39 | 入群、领券、正式报名与答疑 |
