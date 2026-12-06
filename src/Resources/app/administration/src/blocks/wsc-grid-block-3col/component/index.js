import template from './wsc-cms-block-grid-3col.html.twig';
import './wsc-cms-block-grid-3col.scss';

Shopware.Component.register('sw-cms-block-wsc-grid-block-3col', {
    template,
    props: {
        block: {
            type: Object,
            required: true,
        },
    },
});
