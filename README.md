# 轻盈猪猪 · 减脂日记

用每日任务和猪猪奖励，轻松记录你的健康减脂旅程。

## 部署到 GitHub Pages

1. 在 GitHub 上创建一个新仓库（如 `losefatapp`）
2. 将项目推送到仓库：

```bash
git init
git add .
git commit -m "init"
git branch -M main
git remote add origin git@github.com:<你的用户名>/<仓库名>.git
git push -u origin main
```

3. 打开仓库页面，进入 **Settings → Pages**
4. **Source** 选择 **Deploy from a branch**，分支选 `main`，目录选 `/ (root)`
5. 点击 **Save**，等待部署完成
6. 部署成功后访问地址为 `https://<你的用户名>.github.io/<仓库名>/`

## 打包为 Android APK

1. 确保项目已部署到 GitHub Pages（或其他 HTTPS 站点）
2. 打开 [PWABuilder](https://www.pwabuilder.com)
3. 在输入框中填入你的 Pages 地址，点击 **Start**
4. 等待分析完成后，点击 **Package for Stores → Android**
5. 下载生成的 APK 文件，安装到安卓设备即可
