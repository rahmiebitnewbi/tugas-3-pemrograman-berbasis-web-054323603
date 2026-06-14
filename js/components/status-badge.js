Vue.component('status-badge', { 
    template: '#tpl-status-badge', props: ['status'],
    computed: { color() { return this.status === 'Selesai' ? 'green' : 'blue'; } }
});