# 数码选购助手 / Digital Buying Assistant

面向购买电子产品用户的 Windows 桌面应用 MVP。第一版已完成欢迎页、地区选择、产品筛选、双语切换、产品详情和购买链接跳转流程。

## 技术栈

- Electron
- React
- TypeScript
- Vite
- lucide-react
- electron-builder

## 当前功能

- 中英双语界面
- 重点地区：中国大陆、美国、英国、法国、德国
- Apple 官网风欢迎页
- 地区选择后同步更新货币、渠道和可售状态
- 产品分类：电脑、手机、耳机、手表
- 价格区间筛选、关键词搜索
- 中国区手机覆盖 Apple、Samsung、Huawei、Xiaomi、vivo、OPPO、HONOR、OnePlus、Redmi
- 美英法德手机覆盖 Apple、Samsung、Google、Motorola、OnePlus、Nothing、Sony、TCL、HMD、Xiaomi、HONOR、OPPO、Fairphone 等主流本地可买品牌
- 电脑覆盖 Apple、Microsoft、Dell、HP、Lenovo、ASUS、Huawei、Razer 等主流本地可买品牌
- 耳机覆盖 Apple、Sony、Bose、Beats、Samsung、Huawei、Xiaomi 等主流本地可买品牌
- 手表覆盖 Apple、Samsung、Garmin、Google、Huawei、Xiaomi、Withings、Amazfit 等主流本地可买品牌
- 收藏产品
- 最多 3 款产品横向参数对比
- 产品详情：处理器、屏幕、电池、摄像头、接口、系统、保修等常见参数
- 多来源购买链接：官方商城、零售商、运营商或电商平台搜索入口

## 运行

### 最终交付版本

安装包：

```text
release/数码选购助手 Setup 0.5.0.exe
```

免安装版：

```text
release/数码选购助手-win-x64/数码选购助手.exe
```

### 开发预览

```bash
npm install
npm run dev
```

如果 Electron 二进制下载失败，可以先指定镜像再安装：

```powershell
$env:ELECTRON_MIRROR='https://npmmirror.com/mirrors/electron/'
npm install
```

如果只想在浏览器中预览：

```bash
npm run dev:web
```

当前开发服务地址：

```text
http://127.0.0.1:5173
```

## 构建

```bash
npm run build
```

生成 Windows 安装包：

```bash
npm run dist
```

构建产物会输出到 `release/`。

## 数据说明

当前产品库位于：

```text
src/data/catalog.ts
```

第一版使用本地示例数据，目的是先验证完整产品体验。正式上线前建议接入官方 API、联盟商品 Feed、授权电商数据源或自建审核后的商品数据库。

## 下一阶段建议

- 增加产品对比页
- 增加收藏夹和历史浏览
- 增加价格历史和库存状态
- 增加真实数据同步服务
- 接入官方/授权商品 API
- 加入地区自动识别和本地保修规则
