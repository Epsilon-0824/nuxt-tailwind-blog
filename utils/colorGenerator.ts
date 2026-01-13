export default function(): string{
    const colors = [
        "#FF5733", // Red-Orange
        "#33FF57", // Lime Green
        "#3357FF", // Bright Blue
        "#F1C40F", // Golden Yellow
        "#8E44AD", // Deep Purple
        "#E67E22", // Vibrant Orange
        "#2ECC71", // Emerald Green
        "#3498DB", // Sky Blue
        "#E74C3C", // Crimson Red
        "#1ABC9C", // Turquoise
        "#F39C12", // Tangerine
        "#9B59B6", // Amethyst
        "#34495E", // Midnight Blue
        "#E91E63", // Hot Pink
        "#00BCD4", // Cyan
        "#4CAF50", // Forest Green
        "#FF6B6B", // Coral Red
        "#4ECDC4", // Mint Green
        "#FFE66D", // Banana Yellow
        "#A8E6CF", // Seafoam
        "#FF8C94", // Salmon Pink
        "#FFDAB9", // Peach
        "#B4E7FF", // Light Blue
        "#C9E4CA", // Sage Green
        "#F8B195"  // Warm Peach
    ]
    return colors[Math.floor(Math.random() * colors.length)];
}