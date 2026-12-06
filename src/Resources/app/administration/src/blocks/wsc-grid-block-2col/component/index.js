import template from './wsc-cms-block-grid-2col.html.twig';
import './wsc-cms-block-grid-2col.scss';

Shopware.Component.register('sw-cms-block-wsc-grid-block-2col', {
    template,
    props: {
        block: {
            type: Object,
            required: true,
        },
    },
});
