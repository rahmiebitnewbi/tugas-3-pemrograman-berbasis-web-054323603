const api = {
    async getData() {
        try {
            const response = await fetch('data/dataBahanAjar.json');
            return await response.json();
        } catch (err) {
            console.error("Gagal memuat API:", err);
            return { stok: [], tracking: [] };
        }
    }
};