"use client";

import React, { useRef, useEffect } from 'react';

const FallingDotsAnimation = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;

        const resizeCanvas = () => {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        };

        // Call resizeCanvas initially and on window resize
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
        // Use a mutation observer to detect parent resize if window resize doesn't catch it
        const observer = new MutationObserver(resizeCanvas);
        if (canvas.parentElement) {
            observer.observe(canvas.parentElement, { attributes: true, childList: true, subtree: true });
        }


        const gravity = 0.1;
        const friction = 0.98;

        class Particle {
            x: number;
            y: number;
            size: number;
            vx: number;
            vy: number;
            color: string;

            constructor(x: number, y: number) {
                this.x = x;
                this.y = y;
                this.size = 3;
                this.vx = (Math.random() - 0.5) * 2;
                this.vy = Math.random() * 1 + 1;
                const isDark = document.documentElement.classList.contains('dark');
                this.color = isDark ? `hsla(0, 0%, 95%, 0.5)` : `hsla(0, 0%, 20%, 0.5)`;
            }

            update() {
                this.vy += gravity;
                this.x += this.vx;
                this.y += this.vy;

                // Floor collision
                if (this.y + this.size > canvas.height) {
                    this.y = canvas.height - this.size;
                    this.vy *= -0.6; // Bounce with energy loss
                    this.vx *= friction;
                }

                // Wall collision
                if (this.x + this.size > canvas.width || this.x - this.size < 0) {
                    this.vx *= -1;
                }
            }

            draw() {
                if (!ctx) return;
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        const particlesArray: Particle[] = [];

        function addParticle() {
            if (particlesArray.length < 200) { // Limit number of particles
                 const x = Math.random() * canvas.width;
                 particlesArray.push(new Particle(x, -10));
            }
        }
        
        let addParticleInterval = setInterval(addParticle, 100);

        function animate() {
            if (!ctx) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            for (const particle of particlesArray) {
                particle.update();
                particle.draw();
            }

            animationFrameId = requestAnimationFrame(animate);
        }

        animate();

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', resizeCanvas);
            observer.disconnect();
            clearInterval(addParticleInterval);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="absolute top-0 left-0 w-full h-full -z-10"
        ></canvas>
    );
};

export default FallingDotsAnimation;
