export const easeCurve = [0.22, 1, 0.36, 1] as const;

export const fadeIn = (delay: number = 0) => ({
    initial: { opacity: 0 },
    animate: {
        opacity: 1,
        transition: { delay, duration: 0.8, ease: easeCurve }
    }
});

export const slideUp = (delay: number = 0) => ({
    initial: { opacity: 0, y: 30 },
    animate: {
        opacity: 1,
        y: 0,
        transition: { delay, duration: 0.8, ease: easeCurve }
    }
});

export const slideInFromRight = (delay: number = 0) => ({
    initial: { opacity: 0, x: 50 },
    animate: {
        opacity: 1,
        x: 0,
        transition: { delay, duration: 0.8, ease: easeCurve }
    }
});

export const staggerContainer = {
    initial: {},
    animate: {
        transition: {
            staggerChildren: 0.1
        }
    }
};

export const pageLoadVariants = {
    initial: { opacity: 0 },
    animate: {
        opacity: 1,
        transition: { duration: 1, ease: easeCurve, staggerChildren: 0.2 }
    }
};

export const cardHover = {
    rest: { y: 0, boxShadow: "0px 0px 0px rgba(245, 158, 11, 0)" },
    hover: {
        y: -8,
        boxShadow: "0px 10px 30px rgba(245, 158, 11, 0.15)",
        transition: { duration: 0.4, ease: easeCurve }
    }
};
