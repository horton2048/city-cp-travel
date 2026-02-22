# 城市CP - 玄学旅行指南

## 项目概述
一款基于五行玄学的轻量级 Web App，用户输入生日即可获取2026年最契合的城市推荐。

## 核心功能
- 五行能量解析（根据日干支计算）
- 10座城市数据库（按五行分类）
- 情绪文案矩阵（每城市3条金句）
- 高清海报生成与保存
- 社交分享（微博分享按钮）

## 技术栈
- React 18 + TailwindCSS
- html2canvas 海报生成
- 毛玻璃设计风格

## 文件结构
- `data/cityData.js` - 城市数据库（本地备份）
- `utils/cityService.js` - 数据库服务（Trickle DB）
- `utils/fiveElements.js` - 五行计算逻辑
- `components/` - UI组件

## 数据库表
- `city` - 城市数据表（Name, Element, ImageUrl, Quote1-3）

## 维护说明
项目更新时需检查此文档是否需要同步更新。
