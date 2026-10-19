import React, { useEffect, useRef } from "react";

export interface CursorDrivenParticleLogoProps {
    /** Additional CSS classes */
    className?: string;
    /** Size of each particle */
    particleSize?: number;
    /** Density of particles (lower number = more particles, minimum 1) */
    particleDensity?: number;
    /** How strongly the cursor pushes particles away */
    dispersionStrength?: number;
    /** Speed at which particles return to origin */
    returnSpeed?: number;
    /** How much of the container the logo fills (0 to 1) */
    logoScale?: number;
    /** Custom color for particles. Overrides inherited text color if set. */
    color?: string;
}

/* Magic Vibe logo, cropped to its artwork (x 56-1023, y 455-620 of the original 1080 canvas). */
const LOGO_W = 967;
const LOGO_H = 165;
const LOGO_SVG =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="56 455 967 165" width="1934" height="330">' +
    '<g fill="#FFFFFF">' +
    `<path d="M85.9,609.7c-6.4,1.3-12.9,2.5-19.3,3.9c0-48.5,0-97.1,0-145.6c11.9,0,23.8,0,35.7-0.1
      c5.6,34.3,11.2,68.6,16.9,102.8c5.7-34.3,11.6-68.6,17.5-102.9c11.7,0,23.5,0,35.2,0c-0.2,42.4-0.4,84.9-0.7,127.3
      c-6.8,1-13.5,2-20.3,3.1c0.4-35.3,0.8-70.5,1.2-105.8c-7,36.3-13.8,72.6-20.5,108.9c-8.6,1.4-17.2,3-25.8,4.5
      c-6.7-37.1-13.3-74.1-19.8-111.2C86.1,533.1,86,571.4,85.9,609.7z"/>` +
    `<path d="M210.3,467.8c11.6,0,23.3,0,34.9,0c9.2,38.5,18.6,77,28.2,115.4c-7.7,0.7-15.3,1.4-23,2.2
      c-2.2-8.8-4.5-17.5-6.7-26.3c-11.5,1-23,2-34.5,3.1c-2.3,9.6-4.7,19.2-7,28.8c-7.6,1-15.3,2-22.9,3.1
      C189.4,551.9,199.7,509.8,210.3,467.8z M215.6,537.9c7.5-0.5,15-1,22.5-1.5c-3.7-18.2-7.3-36.4-10.9-54.5
      C223.4,500.5,219.5,519.2,215.6,537.9z"/>` +
    `<path d="M319,580.3c-11.1,0.7-22.8-1.9-30.6-10.1c-10.7-11.3-11.2-30.3-11.1-44.7c0.1-14.9,1.2-33.3,11.8-45.1
      c8-9,20.1-12.6,32-12.6c10.7,0,21.7,2.9,29.9,10.2c8.5,7.7,11.6,19.3,11.8,30.4c-7.4,0.1-14.8,0.2-22.2,0.4
      c-0.6-5.8-0.8-12.5-5.2-16.7c-3.8-3.6-9.5-3.9-14.3-4c-5.7-0.2-11.9,2-15.7,6.5c-6.3,7.5-5.7,21.6-5.8,30.6c0,8.9-0.2,20.5,5.5,28
      c3.7,4.9,10,6.9,16,6.6c5.1-0.3,10.5-1.7,14.3-5.3c4.5-4.2,5.6-11.7,5.7-17.6c-6.2,0.2-12.4,0.4-18.6,0.7c0-5.8,0.1-11.6,0.1-17.4
      c13.4-0.4,26.8-0.7,40.1-1c-0.1,19.4-0.1,38.8-0.2,58.2c-5.4,0.2-8,0.3-13.4,0.6c0.1-7.7,0.2-15.5,0.2-23.2c-1,3.1-1.5,4.7-2.5,7.8
      C342.7,574.5,330.9,579.5,319,580.3z"/>` +
    `<path d="M378.2,467.7c7.3,0,14.7,0,22,0c-0.1,36.2-0.1,72.4-0.2,108.6c-7.4,0.2-14.7,0.3-22.1,0.6
      C378,540.5,378.1,504.1,378.2,467.7z"/>` +
    `<path d="M455.1,576.6c-12.1-0.1-25.8-2.7-33.8-12.4c-9.4-11.4-10.3-28.2-10.3-42.1c0-14,0.9-30.9,10.3-42.3
      c8-9.6,21.7-12.1,33.7-12.1c11.4,0,25,2,32.6,11.4c7.9,9.7,9,22.8,9.3,34.9c-7.5-0.1-15-0.2-22.5-0.3c0-6.9,0.2-16.9-4.4-21.8
      c-3.4-3.6-10.2-4.2-15.4-4.2c-5.6,0-12.6,1.1-16.2,5.3c-5.9,6.8-5,20.4-5,29.1c0,8.8-0.8,22.1,5,29c3.7,4.3,10.6,5.6,16.3,5.6
      c5.1,0,11.8-0.6,15.3-4.3c4.7-5,4.2-14.8,4.4-21.6c7.5,0.1,15,0.2,22.5,0.4c-0.3,12-1.4,24.8-9.2,34.4
      C480.2,575,466.5,576.7,455.1,576.6z"/>` +
    `<path d="M779.5,466.7c7.4,0,14.9,0,22.3,0c-9,38.2-18.3,76.4-27.7,114.5c-10.5-0.7-21.1-1.4-31.6-2
      c-9.5-37.5-19.2-75-28.8-112.5c7.4,0,14.9,0,22.3,0c7.4,33.1,14.8,66.1,22.1,99.2C765.4,532.9,772.5,499.8,779.5,466.7z"/>` +
    `<path d="M809.7,466.7c7.3,0,14.7,0,22,0c0.2,39.9,0.5,79.7,0.7,119.6c-7.3-0.8-14.7-1.5-22-2.2
      C810.2,545,809.9,505.8,809.7,466.7z"/>` +
    `<path d="M848.5,466.7c17.1,0,34.3,0,51.4,0c7.6-0.2,17.4,1.3,22.1,7.7c5.1,6.9,5.8,16.1,6,24.4c0,0.3,0,0.5,0,0.8
      c0.1,6.6-0.5,14.6-4.2,20.2c-2.6,3.9-6.9,6.9-10.9,9.4c5.4,0.5,9.4,4.7,12.3,8.4c4.9,6.3,5.7,16.4,5.6,24.6
      c-0.1,9.2-0.2,19.8-5.7,27.7c-4.7,6.8-14.8,5.9-21.9,5.2c-18-2.6-36-4.9-54-6.9C849,547.6,848.8,507.2,848.5,466.7z M898.5,515.9
      c3.3,0.2,5.6-0.8,6.9-3c1.3-2.2,1.9-5.6,1.9-10.2c0-4.6-0.6-7.8-1.7-9.7c-1.1-1.9-3.3-2.9-6.3-3c-9.5-0.2-19.1-0.5-28.6-0.7
      c0.1,8.4,0.1,16.8,0.2,25.2C880,515,889.2,515.4,898.5,515.9z M900.4,571.1c3.3,0.4,5.5-0.5,6.7-2.8c1.2-2.3,1.7-6.5,1.7-12.7
      c0-6-0.7-10.4-2.1-13.1c-1.4-2.7-3.9-4.2-7.7-4.5c-9.4-0.7-18.7-1.4-28.1-2.1c0.1,10.6,0.1,21.3,0.2,31.9
      C880.8,568.9,890.6,570,900.4,571.1z"/>` +
    `<path d="M943.4,466.7c23.3,0,46.6,0,70,0c0,9.7,0,19.3,0,29c-15.9-0.6-31.8-1.2-47.7-1.8c0,9.3,0.1,18.5,0.1,27.8
      c15.4,1.1,30.8,2.3,46.3,3.5c0,9.6,0,19.2,0,28.7c-15.4-1.9-30.8-3.6-46.2-5.3c0,9.8,0.1,19.6,0.1,29.4c15.8,2.3,31.7,4.8,47.5,7.4
      c0,9.6,0,19.3,0,28.9c-23.1-4.7-46.2-9.1-69.4-13C943.8,556.5,943.6,511.6,943.4,466.7z"/>` +
    `<path d="M568.8,550.3h-11.2V498h20.5l9.9,39.7l9.9-39.7h20.3v52.3h-11.7l0.4-42.4l-11.5,42.4h-14.9l-11.5-42.4
      L568.8,550.3z"/>` +
    `<path d="M659.3,497.8h12.8l-16.3,52.5h-18.1l-16.3-52.5h12.8l12.5,45.9L659.3,497.8z"/>` +
    `<path d="M644.2,582.5h-63.7c-32.2,0-58.4-26.2-58.4-58.4c0-32.2,26.2-58.4,58.4-58.4h63.7
      c32.2,0,58.4,26.2,58.4,58.4C702.6,556.3,676.4,582.5,644.2,582.5z M580.5,473.6c-27.8,0-50.4,22.6-50.4,50.4
      c0,27.8,22.6,50.4,50.4,50.4h63.7c27.8,0,50.4-22.6,50.4-50.4c0-27.8-22.6-50.4-50.4-50.4H580.5z"/>` +
    "</g></svg>";

class Particle {
    x: number;
    y: number;
    originX: number;
    originY: number;
    vx: number;
    vy: number;
    size: number;
    color: string;
    dispersion: number;
    returnSpd: number;

    constructor(
        x: number,
        y: number,
        size: number,
        color: string,
        dispersion: number,
        returnSpd: number
    ) {
        this.x = x + (Math.random() - 0.5) * 10; // start with slight randomness
        this.y = y + (Math.random() - 0.5) * 10;
        this.originX = x;
        this.originY = y;
        this.vx = (Math.random() - 0.5) * 5;
        this.vy = (Math.random() - 0.5) * 5;
        this.size = size;
        this.color = color;
        this.dispersion = dispersion;
        this.returnSpd = returnSpd;
    }

    update(mouseX: number, mouseY: number) {
        const dx = mouseX - this.x;
        const dy = mouseY - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        // Physics interaction with mouse
        const interactionRadius = 120; // 120px interaction radius

        if (distance < interactionRadius && mouseX !== -1000 && mouseY !== -1000) {
            const forceDirectionX = dx / distance;
            const forceDirectionY = dy / distance;

            const force = (interactionRadius - distance) / interactionRadius;

            // Calculate repulsion
            this.vx -= forceDirectionX * force * this.dispersion;
            this.vy -= forceDirectionY * force * this.dispersion;
        }

        // Return to origin (spring physics)
        this.vx += (this.originX - this.x) * this.returnSpd;
        this.vy += (this.originY - this.y) * this.returnSpd;

        // Friction
        this.vx *= 0.85;
        this.vy *= 0.85;

        // Add subtle noise/jitter when close to origin
        const distToOrigin = Math.sqrt(
            Math.pow(this.x - this.originX, 2) + Math.pow(this.y - this.originY, 2)
        );
        if (distToOrigin < 1 && Math.random() > 0.95) {
            this.vx += (Math.random() - 0.5) * 0.2;
            this.vy += (Math.random() - 0.5) * 0.2;
        }

        this.x += this.vx;
        this.y += this.vy;
    }

    draw(ctx: CanvasRenderingContext2D) {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

export function CursorDrivenParticleLogo({
    className = "",
    particleSize = 1.5,
    particleDensity = 4,
    dispersionStrength = 15,
    returnSpeed = 0.08,
    logoScale = 0.8,
    color,
}: CursorDrivenParticleLogoProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) return;

        let animationFrameId = 0;
        let particles: Particle[] = [];
        let logoLoaded = false;
        let cancelled = false;

        let mouseX = -1000;
        let mouseY = -1000;

        let containerWidth = 0;
        let containerHeight = 0;

        const logo = new Image();

        const init = () => {
            const container = containerRef.current;
            if (!container || !logoLoaded) return;

            containerWidth = container.clientWidth;
            containerHeight = container.clientHeight;

            const dpr = window.devicePixelRatio || 1;
            canvas.width = containerWidth * dpr;
            canvas.height = containerHeight * dpr;
            canvas.style.width = `${containerWidth}px`;
            canvas.style.height = `${containerHeight}px`;

            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.scale(dpr, dpr);

            // Determine particle color
            const computedStyle = window.getComputedStyle(container);
            const particleColor = color || computedStyle.color || "#ffffff";

            ctx.clearRect(0, 0, containerWidth, containerHeight);

            // Draw the logo centered and fitted to generate the pixel map
            const ratio = LOGO_W / LOGO_H;
            const drawW = Math.min(
                containerWidth * logoScale,
                containerHeight * logoScale * ratio
            );
            const drawH = drawW / ratio;
            ctx.drawImage(
                logo,
                (containerWidth - drawW) / 2,
                (containerHeight - drawH) / 2,
                drawW,
                drawH
            );

            // Get pixel data
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            particles = [];

            // Create particles from logo pixels
            const step = Math.max(1, Math.floor(particleDensity * dpr));
            for (let y = 0; y < imageData.height; y += step) {
                for (let x = 0; x < imageData.width; x += step) {
                    const index = (y * imageData.width + x) * 4;
                    const alpha = imageData.data[index + 3] || 0;

                    if (alpha > 128) {
                        particles.push(
                            new Particle(
                                x / dpr,
                                y / dpr,
                                particleSize,
                                particleColor,
                                dispersionStrength,
                                returnSpeed
                            )
                        );
                    }
                }
            }
        };

        const animate = () => {
            ctx.clearRect(0, 0, containerWidth, containerHeight);

            particles.forEach((particle) => {
                particle.update(mouseX, mouseY);
                particle.draw(ctx);
            });
            animationFrameId = requestAnimationFrame(animate);
        };

        const setPointer = (clientX: number, clientY: number) => {
            const rect = canvas.getBoundingClientRect();
            mouseX = clientX - rect.left;
            mouseY = clientY - rect.top;
        };

        const handleMouseMove = (e: MouseEvent) => setPointer(e.clientX, e.clientY);

        const handleTouch = (e: TouchEvent) => {
            if (!e.touches[0]) return;
            setPointer(e.touches[0].clientX, e.touches[0].clientY);
        };

        const handleLeave = () => {
            mouseX = -1000;
            mouseY = -1000;
        };

        logo.onload = () => {
            if (cancelled) return;
            logoLoaded = true;
            init();
            animate();
        };
        logo.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(LOGO_SVG);

        const resizeObserver = new ResizeObserver(() => {
            init();
        });
        if (containerRef.current) {
            resizeObserver.observe(containerRef.current);
        }

        canvas.addEventListener("mousemove", handleMouseMove);
        canvas.addEventListener("mouseleave", handleLeave);
        canvas.addEventListener("touchstart", handleTouch, { passive: true });
        canvas.addEventListener("touchmove", handleTouch, { passive: true });
        canvas.addEventListener("touchend", handleLeave);

        return () => {
            cancelled = true;
            resizeObserver.disconnect();
            canvas.removeEventListener("mousemove", handleMouseMove);
            canvas.removeEventListener("mouseleave", handleLeave);
            canvas.removeEventListener("touchstart", handleTouch);
            canvas.removeEventListener("touchmove", handleTouch);
            canvas.removeEventListener("touchend", handleLeave);
            cancelAnimationFrame(animationFrameId);
        };
    }, [particleSize, particleDensity, dispersionStrength, returnSpeed, logoScale, color]);

    return (
        <div
            ref={containerRef}
            className={className}
            style={{
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                touchAction: "none",
            }}
        >
            <canvas
                ref={canvasRef}
                style={{ display: "block", width: "100%", height: "100%" }}
            />
        </div>
    );
}

export default function App() {
    return (
        <div
            style={{
                width: "100%",
                height: "100vh",
                background: "#0c0f0e",
                color: "#ffffff",
            }}
        >
            <CursorDrivenParticleLogo />
        </div>
    );
}
