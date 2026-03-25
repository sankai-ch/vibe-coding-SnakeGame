# Classic Snake Demo

这是一个在本地静态页面中运行的经典贪吃蛇游戏（Classic Snake）。核心逻辑 deterministic，可通过键盘与触屏控制，依靠自建的 Node 静态服务器提供开发体验。

## 运行（Run）
1. `npm install`
2. `npm run dev`
3. 打开浏览器访问 `http://localhost:4000`

## 操作指南（Controls）
- 桌面：使用箭头键或 WASD 控制蛇的方向
- 移动端：点击页面下方上/下/左/右按钮
- 暂停：点击 Pause；点击 Resume 可继续；Restart 重新初始化游戏

## 核心逻辑测试（Core Tests）
- `npm test` 会运行 `tests/game.test.js`，覆盖：
  - 蛇向前移动
  - 吃到食物后增长并加分
  - 撞墙、自撞判定
  - 食物只出现在未占据的格子

## 手动验收清单（Manual checklist）
- 确认键盘或触控按钮能改变方向
- 吃到食物后得分 +1，蛇身长度增加
- 撞墙或击中自身后出现“Game over”提示
- Pause 期间无自动移动，Resume 后继续，Restart 直接复位
