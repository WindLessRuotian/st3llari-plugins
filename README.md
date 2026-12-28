# 群星插件清单

给群星（St3llari）用的插件索引。加进群星以后，可以在“发现”里直接安装下面几个插件，**出新版本时会提示更新**。

| 插件 | 是什么 |
|---|---|
| [开屏动画](https://github.com/WindLessRuotian/st3llari-startup-screen) | 启动时驾驶机甲飞过陨石带和虫洞，进入星枢基地 |
| [群星小挂件](https://github.com/WindLessRuotian/st3llari-star-widget) | 八位角色站在右下角，会说话、能召唤、能蹦迪 |
| [全息界面](https://github.com/WindLessRuotian/st3llari-holo-ui) | 实时星系、炫彩面板，和显示 AI 派活过程的运算光环 |

## 怎么用

1. 群星 → 插件 → 实验性 → 打开“自定义插件索引”。
2. 插件页会多出“发现”，点进去 → 添加索引源，填：

   ```
   git+https://github.com/WindLessRuotian/st3llari-plugins.git
   ```

3. 选插件，点安装，再启用。

电脑上要装有 [Git](https://git-scm.com/)，并且能访问 GitHub。

## 以前直接填仓库地址装的

群星不会给那样装的插件检查更新。先卸载，再从“发现”里重新安装一次，以后就有更新提示了，原来的设置会保留。

## 维护

发完某个插件的新版并推送后，在本文件夹运行 `node update.mjs`，再提交 `index.json`。脚本会从旁边各插件文件夹的 git 记录里读版本、标题和图标，只认已经推送的提交。

清单和脚本按 MIT 许可提供。各插件里的图片、声音有各自的说明，见它们的仓库。
