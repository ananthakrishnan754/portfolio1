// ============= PARTICLES CONFIGURATION =============
// Initialize tsParticles
// Documentation: https://particles.js.org/
document.addEventListener("DOMContentLoaded", async () => {
    await tsParticles.load("particles-js", {
        fullScreen: { enable: false }, // confined to the container
        background: {
            color: { value: "transparent" },
        },
        fpsLimit: 120,
        interactivity: {
            events: {
                onClick: {
                    enable: true,
                    mode: "push", // Add particles on click
                },
                onHover: {
                    enable: true,
                    mode: "repulse", // Particles move away from cursor
                },
                resize: true,
            },
            modes: {
                push: {
                    quantity: 4,
                },
                repulse: {
                    distance: 100,
                    duration: 0.4,
                },
                attract: { // Optional gravity effect configuration
                    distance: 200,
                    duration: 0.4,
                    easing: "ease-out-quad",
                    factor: 1,
                    maxSpeed: 50,
                    speed: 1
                }
            },
        },
        particles: {
            color: {
                value: "#ff7a18", // Theme orange color
            },
            links: {
                color: "#ff7a18",
                distance: 150,
                enable: true,
                opacity: 0.2,
                width: 1,
            },
            collisions: {
                enable: true,
            },
            move: {
                direction: "none",
                enable: true,
                outModes: {
                    default: "bounce",
                },
                random: false,
                speed: 1.5, // Gentle movement
                straight: false,
            },
            number: {
                density: {
                    enable: true,
                    area: 800,
                },
                value: 80,
            },
            opacity: {
                value: 0.3,
            },
            shape: {
                type: "circle",
            },
            size: {
                value: { min: 1, max: 3 },
            },
        },
        detectRetina: true,
    });
});
