"use client";

import React, { useRef, useEffect } from 'react';

const CollisionAnimation = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        const mouse = {
            x: -1000,
            y: -1000,
            radius: 100,
        };

        const handleMouseMove = (event: MouseEvent) => {
            mouse.x = event.clientX;
            mouse.y = event.clientY;
        };
        window.addEventListener('mousemove', handleMouseMove);
        const handleMouseOut = () => {
            mouse.x = -1000;
            mouse.y = -1000;
        }
        window.addEventListener('mouseout', handleMouseOut);

        class Particle {
            x: number;
            y: number;
            size: number;
            vx: number;
            vy: number;
            color: string;
            shape: 'circle' | 'line';
            angle: number;
            lineLength: number;


            constructor(shape: 'circle' | 'line') {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = 5;
                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = (Math.random() - 0.5) * 0.5;
                const isDark = document.documentElement.classList.contains('dark');
                this.color = isDark ? 'hsla(0, 0%, 80%, 0.2)' : 'hsla(0, 0%, 40%, 0.4)';
                this.shape = shape;
                this.angle = Math.random() * Math.PI * 2;
                this.lineLength = this.size * 2 * 4; // diameter of 4 dots
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                // Wall collision
                if (this.x + this.size > canvas.width || this.x - this.size < 0) {
                    this.vx *= -1;
                }
                if (this.y + this.size > canvas.height || this.y - this.size < 0) {
                    this.vy *= -1;
                }
                
                if (this.shape === 'line') {
                    this.angle += 0.005;
                }
            }

            draw() {
                if (!ctx) return;
                ctx.fillStyle = this.color;
                ctx.strokeStyle = this.color;
                ctx.lineWidth = 1;
                ctx.beginPath();
                if (this.shape === 'circle') {
                    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                    ctx.fill();
                } else { // line
                    const halfLength = this.lineLength / 2;
                    ctx.moveTo(
                        this.x + Math.cos(this.angle) * halfLength,
                        this.y + Math.sin(this.angle) * halfLength
                    );
                    ctx.lineTo(
                        this.x - Math.cos(this.angle) * halfLength,
                        this.y - Math.sin(this.angle) * halfLength
                    );
                    ctx.stroke();
                }
            }
        }

        const particlesArray: Particle[] = [];
        const numberOfParticles = 50;
        for (let i = 0; i < numberOfParticles; i++) {
            // Create an equal number of dots and lines
            const shape = i < numberOfParticles / 2 ? 'circle' : 'line';
            particlesArray.push(new Particle(shape));
        }

        function handleCollisions() {
            for (let i = 0; i < particlesArray.length; i++) {
                // Particle-mouse collision
                const dx = particlesArray[i].x - mouse.x;
                const dy = particlesArray[i].y - mouse.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < mouse.radius + particlesArray[i].size) {
                    const forceDirectionX = dx / distance;
                    const forceDirectionY = dy / distance;
                    const force = (mouse.radius - distance) / mouse.radius;
                    particlesArray[i].vx += forceDirectionX * force * 0.5;
                    particlesArray[i].vy += forceDirectionY * force * 0.5;
                }
                
                // Particle-particle collision
                for (let j = i + 1; j < particlesArray.length; j++) {
                    const dx = particlesArray[j].x - particlesArray[i].x;
                    const dy = particlesArray[j].y - particlesArray[i].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    const minDistance = particlesArray[i].size + particlesArray[j].size;

                    if (distance < minDistance) {
                        const angle = Math.atan2(dy, dx);
                        const targetX = particlesArray[i].x + Math.cos(angle) * minDistance;
                        const targetY = particlesArray[i].y + Math.sin(angle) * minDistance;
                        const ax = (targetX - particlesArray[j].x) * 0.05;
                        const ay = (targetY - particlesArray[j].y) * 0.05;

                        particlesArray[i].vx -= ax;
                        particlesArray[i].vy -= ay;
                        particlesArray[j].vx += ax;
                        particlesArray[j].vy += ay;
                    }
                }
            }
        }


        function animate() {
            if (!ctx) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            handleCollisions();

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
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseout', handleMouseOut);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="absolute top-0 left-0 w-full h-full -z-10"
        ></canvas>
    );
};

export default CollisionAnimation;
