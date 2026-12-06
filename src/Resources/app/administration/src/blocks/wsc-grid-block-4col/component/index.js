import template from './wsc-cms-block-grid-4col.html.twig';
import './wsc-cms-block-grid-4col.scss';

Shopware.Component.register('sw-cms-block-wsc-grid-block-4col', {
    template,
    props: {
        block: {
            type: Object,
            required: true,
        },
    },
});
