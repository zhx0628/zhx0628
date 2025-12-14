<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no">
    <title>JavaScript 全屏流星雨特效</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            overflow: hidden; /* 彻底隐藏滚动条 */
            margin: 0;
            padding: 0;
        }
        canvas {
            display: block;
            position: fixed; /* 固定定位，跟随视口 */
            top: 0;
            left: 0;
            z-index: -1; /* 可置于页面底层当背景 */
        }
    </style>
</head>
<body>
    <canvas id="meteorCanvas"></canvas>

    <script>
        const canvas = document.getElementById('meteorCanvas');
        const ctx = canvas.getContext('2d');

        // 强制画布尺寸等于屏幕视口大小
        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            // 适配移动端屏幕旋转
            canvas.width = document.documentElement.clientWidth;
            canvas.height = document.documentElement.clientHeight;
        }
        resizeCanvas();
        // 监听窗口大小变化和屏幕旋转
        window.addEventListener('resize', resizeCanvas);
        window.addEventListener('orientationchange', resizeCanvas);

        class Meteor {
            constructor() {
                this.reset();
            }

            reset() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * -canvas.height;
                this.length = Math.random() * 100 + 50;
                this.speed = Math.random() * 5 + 3;
                this.angle = Math.PI / 6;
                this.width = Math.random() * 2 + 1;
                this.alpha = Math.random() * 0.5 + 0.3;
            }

            draw() {
                ctx.save();
                ctx.globalAlpha = this.alpha;
                ctx.beginPath();
                ctx.moveTo(this.x, this.y);
                ctx.lineTo(
                    this.x - this.length * Math.cos(this.angle),
                    this.y + this.length * Math.sin(this.angle)
                );
                ctx.strokeStyle = '#fff';
                ctx.lineWidth = this.width;
                ctx.stroke();
                ctx.restore();
            }

            update() {
                this.x -= this.speed * Math.cos(this.angle);
                this.y += this.speed * Math.sin(this.angle);
                if (this.y > canvas.height || this.x < 0) {
                    this.reset();
                }
            }
        }

        const meteors = [];
        const meteorCount = 50; // 增加数量让全屏效果更密集
        for (let i = 0; i < meteorCount; i++) {
            meteors.push(new Meteor());
        }

        function animate() {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            meteors.forEach(meteor => {
                meteor.update();
                meteor.draw();
            });

            requestAnimationFrame(animate);
        }

        animate();
    </script>
</body>
</html>