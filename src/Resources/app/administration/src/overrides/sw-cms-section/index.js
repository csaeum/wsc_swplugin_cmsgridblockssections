/*
 * This file is part of wsc_swplugin_cmsgridblockssections.
 *
 * (c) Christian Säum <Christian.Saeum@Web-SEO-Consulting.eu> - Web-SEO-Consulting.eu
 *
 * This source file is subject to the GNU Affero General Public License v3
 * that is bundled with this source code in the file LICENSE.
 */

import template from './sw-cms-section.html.twig';
import './sw-cms-section.scss';

Shopware.Component.override('sw-cms-section', {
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

        wscGridColumns() {
            if (!this.isWscGridSection) {
                return [];
            }
            const count = this.wscGridColumnCount;
            const result = [];
            for (let i = 1; i <= count; i++) {
                const position = `col${i}`;
                const blocks = this.section.blocks
                    .filter((b) => this.blockTypeExists(b.type) && b.sectionPosition === position)
                    .sort((a, b) => a.position - b.position);
                result.push({ position, blocks });
            }
            return result;
        },
    },

    methods: {
        wscRowStyle() {
            if (!this.isWscGridSection || !this.section.config) return {};
            const style = {};

            const gutter = this.section.config.rowGutter?.value ?? '';
            const gutterMatch = gutter.match(/\bg-(\d+)\b/);
            if (gutterMatch) {
                const gutterMap = { 0: '0', 1: '0.25rem', 2: '0.5rem', 3: '1rem', 4: '1.5rem', 5: '3rem' };
                style.gap = gutterMap[parseInt(gutterMatch[1])] ?? '0';
            }

            const align = this.section.config.rowAlign?.value ?? '';
            const alignMatch = align.match(/align-items-(\w+)/);
            if (alignMatch) {
                const map = { start: 'flex-start', end: 'flex-end', center: 'center', stretch: 'stretch', baseline: 'baseline' };
                style.alignItems = map[alignMatch[1]] ?? alignMatch[1];
            }

            const justify = this.section.config.rowJustify?.value ?? '';
            const justifyMatch = justify.match(/justify-content-(\w+)/);
            if (justifyMatch) {
                const map = { start: 'flex-start', end: 'flex-end', center: 'center', between: 'space-between', around: 'space-around', evenly: 'space-evenly' };
                style.justifyContent = map[justifyMatch[1]] ?? justifyMatch[1];
            }

            return style;
        },

        wscColFlexStyle(colPosition) {
            const colIndex = colPosition.replace('col', '');
            const widthClass = this.section.config?.[`col${colIndex}Width`]?.value ?? 'col';
            const match = widthClass.match(/col-(?:md|lg)-(\d+)/);
            const flex = match ? parseInt(match[1], 10) : 1;
            return { flex: `${flex} ${flex} 0` };
        },

        createdComponent() {
            this.$super('createdComponent');
            if (this.isWscGridSection) {
                this.initWscSectionConfig();
            }
        },

        initWscSectionConfig() {
            if (!this.section.config) {
                this.section.config = {};
            }
            const count = this.wscGridColumnCount;
            const defaults = this.getWscDefaultWidths(count);
            for (let i = 1; i <= count; i++) {
                const width = defaults[i - 1] ?? 'col';
                if (!this.section.config[`col${i}Width`]) {
                    this.section.config[`col${i}Width`] = { value: width, source: 'static' };
                }
                if (!this.section.config[`col${i}Visibility`]) {
                    this.section.config[`col${i}Visibility`] = { value: '', source: 'static' };
                }
                if (!this.section.config[`col${i}Order`]) {
                    this.section.config[`col${i}Order`] = { value: '', source: 'static' };
                }
            }
            if (!this.section.config.rowGutter) {
                this.section.config.rowGutter = { value: 'g-0', source: 'static' };
            }
            if (!this.section.config.rowAlign) {
                this.section.config.rowAlign = { value: '', source: 'static' };
            }
            if (!this.section.config.rowJustify) {
                this.section.config.rowJustify = { value: '', source: 'static' };
            }
        },

        getWscDefaultWidths(count) {
            const defaults = {
                2: ['col-12 col-md-6', 'col-12 col-md-6'],
                3: ['col-12 col-md-4', 'col-12 col-md-4', 'col-12 col-md-4'],
                4: ['col-12 col-md-3', 'col-12 col-md-3', 'col-12 col-md-3', 'col-12 col-md-3'],
                5: ['col', 'col', 'col', 'col', 'col'],
                6: ['col-12 col-md-2', 'col-12 col-md-2', 'col-12 col-md-2', 'col-12 col-md-2', 'col-12 col-md-2', 'col-12 col-md-2'],
            };
            return defaults[count] ?? [];
        },
    },
});
