import template from './wsc-cms-block-grid-6col.html.twig';
import './wsc-cms-block-grid-6col.scss';

Shopware.Component.register('sw-cms-block-wsc-grid-block-6col', {
    template,
    props: {
        block: {
            type: Object,
            required: true,
        },
    },
});
