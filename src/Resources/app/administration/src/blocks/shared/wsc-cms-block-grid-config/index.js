/*
 * This file is part of wsc_swplugin_cmsgridblockssections.
 *
 * (c) Christian Säum <Christian.Saeum@Web-SEO-Consulting.eu> - Web-SEO-Consulting.eu
 *
 * This source file is subject to the GNU Affero General Public License v3
 * that is bundled with this source code in the file LICENSE.
 */

import template from './wsc-cms-block-grid-config.html.twig';

Shopware.Component.register('wsc-cms-block-grid-config', {
    template,

    props: {
        block: {
            type: Object,
            required: true,
        },
    },

    computed: {
        columnCount() {
            const match = this.block.type?.match(/(\d+)col$/);
            return match ? parseInt(match[1], 10) : 2;
        },

        columnIndexes() {
            return Array.from({ length: this.columnCount }, (_, i) => i + 1);
        },

        presets() {
            const map = {
                2: [
                    { label: '6+6', widths: ['col-12 col-md-6', 'col-12 col-md-6'] },
                    { label: '8+4', widths: ['col-12 col-md-8', 'col-12 col-md-4'] },
                    { label: '4+8', widths: ['col-12 col-md-4', 'col-12 col-md-8'] },
                    { label: '9+3', widths: ['col-12 col-md-9', 'col-12 col-md-3'] },
                    { label: '3+9', widths: ['col-12 col-md-3', 'col-12 col-md-9'] },
                    { label: '7+5', widths: ['col-12 col-md-7', 'col-12 col-md-5'] },
                    { label: '5+7', widths: ['col-12 col-md-5', 'col-12 col-md-7'] },
                ],
                3: [
                    { label: '4+4+4', widths: ['col-12 col-md-4', 'col-12 col-md-4', 'col-12 col-md-4'] },
                    { label: '6+3+3', widths: ['col-12 col-md-6', 'col-12 col-md-3', 'col-12 col-md-3'] },
                    { label: '3+6+3', widths: ['col-12 col-md-3', 'col-12 col-md-6', 'col-12 col-md-3'] },
                    { label: '3+3+6', widths: ['col-12 col-md-3', 'col-12 col-md-3', 'col-12 col-md-6'] },
                    { label: '8+2+2', widths: ['col-12 col-md-8', 'col-12 col-md-2', 'col-12 col-md-2'] },
                    { label: '2+8+2', widths: ['col-12 col-md-2', 'col-12 col-md-8', 'col-12 col-md-2'] },
                    { label: '2+2+8', widths: ['col-12 col-md-2', 'col-12 col-md-2', 'col-12 col-md-8'] },
                ],
                4: [
                    { label: '3+3+3+3', widths: ['col-12 col-md-3', 'col-12 col-md-3', 'col-12 col-md-3', 'col-12 col-md-3'] },
                    { label: '6+2+2+2', widths: ['col-12 col-md-6', 'col-12 col-md-2', 'col-12 col-md-2', 'col-12 col-md-2'] },
                    { label: '2+6+2+2', widths: ['col-12 col-md-2', 'col-12 col-md-6', 'col-12 col-md-2', 'col-12 col-md-2'] },
                ],
                5: [
                    { label: 'row-cols-5', widths: ['col', 'col', 'col', 'col', 'col'] },
                ],
                6: [
                    { label: '2+2+2+2+2+2', widths: ['col-12 col-md-2', 'col-12 col-md-2', 'col-12 col-md-2', 'col-12 col-md-2', 'col-12 col-md-2', 'col-12 col-md-2'] },
                ],
            };
            return map[this.columnCount] ?? [];
        },
    },

    methods: {
        getConfig(key, defaultVal = '') {
            return this.block.config?.[key]?.value ?? defaultVal;
        },

        setConfig(key, value) {
            if (!this.block.config) {
                this.block.config = {};
            }
            if (!this.block.config[key]) {
                this.block.config[key] = { source: 'static', value: null };
            }
            this.block.config[key].value = value;
        },

        applyPreset(preset) {
            preset.widths.forEach((width, idx) => {
                this.setConfig(`col${idx + 1}Width`, width);
            });
        },
    },
});
