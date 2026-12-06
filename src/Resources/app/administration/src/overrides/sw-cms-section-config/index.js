/*
 * This file is part of wsc_swplugin_cmsgridblockssections.
 *
 * (c) Christian Säum <Christian.Saeum@Web-SEO-Consulting.eu> - Web-SEO-Consulting.eu
 *
 * This source file is subject to the GNU Affero General Public License v3
 * that is bundled with this source code in the file LICENSE.
 */

import template from './sw-cms-section-config.html.twig';

Shopware.Component.override('sw-cms-section-config', {
    template,

    computed: {
        isWscGridSection() {
            return this.section.type?.startsWith('wsc-grid-section-') ?? false;
        },

        wscGridColumnCount() {
            if (!this.isWscGridSection) {
                return 0;
            }
            const match = this.section.type.match(/(\d+)col$/);
            return match ? parseInt(match[1], 10) : 0;
        },

        wscColumnIndexes() {
            return Array.from({ length: this.wscGridColumnCount }, (_, i) => i + 1);
        },

        wscActivePresetLabel() {
            const cols = this.wscColumnIndexes.map(i => this.getColConfig(i, 'Width'));
            const match = this.wscPresets.find(preset =>
                preset.widths.length === cols.length &&
                preset.widths.every((w, idx) => w === cols[idx])
            );
            return match ? match.label : null;
        },

        wscPresets() {
            const w = (n) => `col-12 col-md-${n}`;
            const presets = {
                2: [
                    { label: '6+6',   widths: [w(6), w(6)] },
                    { label: '7+5',   widths: [w(7), w(5)] },
                    { label: '5+7',   widths: [w(5), w(7)] },
                    { label: '8+4',   widths: [w(8), w(4)] },
                    { label: '4+8',   widths: [w(4), w(8)] },
                    { label: '9+3',   widths: [w(9), w(3)] },
                    { label: '3+9',   widths: [w(3), w(9)] },
                    { label: '10+2',  widths: [w(10), w(2)] },
                    { label: '2+10',  widths: [w(2), w(10)] },
                ],
                3: [
                    { label: '4+4+4', widths: [w(4), w(4), w(4)] },
                    { label: '6+3+3', widths: [w(6), w(3), w(3)] },
                    { label: '3+6+3', widths: [w(3), w(6), w(3)] },
                    { label: '3+3+6', widths: [w(3), w(3), w(6)] },
                    { label: '8+2+2', widths: [w(8), w(2), w(2)] },
                    { label: '2+8+2', widths: [w(2), w(8), w(2)] },
                    { label: '2+2+8', widths: [w(2), w(2), w(8)] },
                    { label: '5+5+2', widths: [w(5), w(5), w(2)] },
                    { label: '5+2+5', widths: [w(5), w(2), w(5)] },
                    { label: '2+5+5', widths: [w(2), w(5), w(5)] },
                    { label: '6+4+2', widths: [w(6), w(4), w(2)] },
                    { label: '2+4+6', widths: [w(2), w(4), w(6)] },
                    { label: '5+4+3', widths: [w(5), w(4), w(3)] },
                    { label: '3+4+5', widths: [w(3), w(4), w(5)] },
                    { label: '7+3+2', widths: [w(7), w(3), w(2)] },
                    { label: '2+3+7', widths: [w(2), w(3), w(7)] },
                ],
                4: [
                    { label: '3+3+3+3',   widths: [w(3), w(3), w(3), w(3)] },
                    { label: '6+2+2+2',   widths: [w(6), w(2), w(2), w(2)] },
                    { label: '2+6+2+2',   widths: [w(2), w(6), w(2), w(2)] },
                    { label: '2+2+6+2',   widths: [w(2), w(2), w(6), w(2)] },
                    { label: '2+2+2+6',   widths: [w(2), w(2), w(2), w(6)] },
                    { label: '4+4+2+2',   widths: [w(4), w(4), w(2), w(2)] },
                    { label: '4+2+4+2',   widths: [w(4), w(2), w(4), w(2)] },
                    { label: '4+2+2+4',   widths: [w(4), w(2), w(2), w(4)] },
                    { label: '2+4+4+2',   widths: [w(2), w(4), w(4), w(2)] },
                    { label: '2+4+2+4',   widths: [w(2), w(4), w(2), w(4)] },
                    { label: '2+2+4+4',   widths: [w(2), w(2), w(4), w(4)] },
                    { label: '4+3+3+2',   widths: [w(4), w(3), w(3), w(2)] },
                    { label: '2+3+3+4',   widths: [w(2), w(3), w(3), w(4)] },
                ],
                5: [
                    { label: 'gleich',      widths: ['col', 'col', 'col', 'col', 'col'] },
                    { label: '4+2+2+2+2',  widths: [w(4), w(2), w(2), w(2), w(2)] },
                    { label: '2+4+2+2+2',  widths: [w(2), w(4), w(2), w(2), w(2)] },
                    { label: '2+2+4+2+2',  widths: [w(2), w(2), w(4), w(2), w(2)] },
                    { label: '2+2+2+4+2',  widths: [w(2), w(2), w(2), w(4), w(2)] },
                    { label: '2+2+2+2+4',  widths: [w(2), w(2), w(2), w(2), w(4)] },
                    { label: '3+3+2+2+2',  widths: [w(3), w(3), w(2), w(2), w(2)] },
                    { label: '2+3+3+2+2',  widths: [w(2), w(3), w(3), w(2), w(2)] },
                    { label: '2+2+3+3+2',  widths: [w(2), w(2), w(3), w(3), w(2)] },
                    { label: '2+2+2+3+3',  widths: [w(2), w(2), w(2), w(3), w(3)] },
                ],
                6: [
                    { label: '2+2+2+2+2+2', widths: [w(2), w(2), w(2), w(2), w(2), w(2)] },
                ],
            };
            return presets[this.wscGridColumnCount] ?? [];
        },
    },

    methods: {
        getColConfig(colIndex, key) {
            return this.section.config?.[`col${colIndex}${key}`]?.value ?? '';
        },

        setColConfig(colIndex, key, value) {
            if (!this.section.config) {
                this.section.config = {};
            }
            const cfgKey = `col${colIndex}${key}`;
            if (!this.section.config[cfgKey]) {
                this.section.config[cfgKey] = { source: 'static', value: null };
            }
            this.section.config[cfgKey].value = value;
        },

        getRowConfig(key) {
            return this.section.config?.[key]?.value ?? '';
        },

        setRowConfig(key, value) {
            if (!this.section.config) {
                this.section.config = {};
            }
            if (!this.section.config[key]) {
                this.section.config[key] = { source: 'static', value: null };
            }
            this.section.config[key].value = value;
        },

        applyPreset(preset) {
            preset.widths.forEach((width, idx) => {
                this.setColConfig(idx + 1, 'Width', width);
            });
        },
    },
});
