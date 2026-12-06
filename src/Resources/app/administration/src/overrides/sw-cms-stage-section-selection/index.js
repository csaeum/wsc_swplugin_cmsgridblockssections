import template from './sw-cms-stage-section-selection.html.twig';
import './sw-cms-stage-section-selection.scss';

Shopware.Component.override('sw-cms-stage-section-selection', {
    template,

    computed: {
        wscSectionTypes() {
            return [
                { type: 'wsc-grid-section-2col', cols: 2 },
                { type: 'wsc-grid-section-3col', cols: 3 },
                { type: 'wsc-grid-section-4col', cols: 4 },
                { type: 'wsc-grid-section-5col', cols: 5 },
                { type: 'wsc-grid-section-6col', cols: 6 },
            ];
        },
    },
});
