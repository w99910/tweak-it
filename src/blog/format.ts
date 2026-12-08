const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// Formatted by hand so the pre-rendered HTML and the browser agree exactly.
export const formatDate = (iso: string) => {
    const [y, m, d] = iso.split('-').map(Number);
    return `${months[m - 1]} ${d}, ${y}`;
};

const images = import.meta.glob('../assets/show-cases/*.webp', {
    eager: true,
    query: '?url',
    import: 'default',
}) as Record<string, string>;

export const imageUrl = (file?: string) => (file ? images[`../assets/show-cases/${file}`] : undefined);
