Vue.component('ba-stock-table', {
    props: ['items'],
    template: `
    <table border="2">
        <thead>
            <tr>
                <th>Kode</th>
                <th>Judul</th>
                <th>Kategori</th>
                <th>UPBJJ</th>
                <th>Rak</th>
                <th>Harga</th>
                <th>Stok</th>
                <th>Safety</th>
                <th>Status</th>
                <th>Aksi</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="item in items" :key="item.kode">
                <td>{{ item.kode }}</td>
                <td>{{ item.judul }}</td>
                <td>{{ item.kategori }}</td>
                <td>{{ item.upbjj }}</td>
                <td>{{ item.lokasiRak }}</td>
                <td>{{ formatRupiah(item.harga) }}</td>
                <td>{{ item.qty }} buah</td>
                <td>{{ item.safety }} buah</td>
                
                <td class="status-cell">
                    <div class="status-container">
                        <span :style="{ color: getStatusColor(item.qty, item.safety), fontWeight: 'bold' }">
                            {{ getStatusIcon(item.qty, item.safety) }} {{ getStatusText(item.qty, item.safety) }}
                        </span>
                        
                        <div class="tooltip-content" v-html="item.catatanHTML"></div>
                    </div>
                </td>

                <td>
                    <button @click="$emit('edit', item)">Edit</button>
                    <button @click="$emit('delete', item)">Hapus</button>
                </td>
            </tr>
        </tbody>
    </table>
    `,
    data() {
        return {
            form: {
                kode: '', judul: '', kategori: '', upbjj: '', 
                lokasiRak: '', harga: 0, qty: 0, safety: 0
            }
        };
    },
    methods: {
        formatRupiah(angka) {
            return 'Rp ' + angka.toLocaleString('id-ID');
        },
        
        getStatusColor(qty, safety) {
            if (qty <= 0) return 'red';      // Kosong
            if (qty < safety) return 'orange'; // Menipis
            return 'green';                 // Aman
        },
        getStatusText(qty, safety) {
            if (qty <= 0) return 'Kosong';
            if (qty < safety) return 'Menipis';
            return 'Aman';
        },
        getStatusIcon(qty, safety) {
            if (qty <= 0) return '⛔';
            if (qty < safety) return '⚠️';
            return '✅';
        },
        
    }
});