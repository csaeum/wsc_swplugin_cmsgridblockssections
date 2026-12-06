import template from './wsc-cms-block-grid-5col.html.twig';
import './wsc-cms-block-grid-5col.scss';

Shopware.Component.register('sw-cms-block-wsc-grid-block-5col', {
    template,
    props: {
        block: {
            type: Object,
            required: true,
        },
    },
});
