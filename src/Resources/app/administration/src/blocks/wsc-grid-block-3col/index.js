import './component';
import './preview';

Shopware.Service('cmsService').registerCmsBlock({
    name: 'wsc-grid-block-3col',
    label: 'wsc.cms.blocks.grid3col.label',
    category: 'wsc-grid',
    component: 'sw-cms-block-wsc-grid-block-3col',
    previewComponent: 'sw-cms-preview-wsc-grid-block-3col',
    configComponent: 'wsc-cms-block-grid-config',
    defaultConfig: {
        marginBottom: null,
        marginTop: null,
        marginLeft: null,
        marginRight: null,
        sizingMode: 'boxed',
        col1Width: 'col-12 col-md-4',
        col1Visibility: '',
        col1Order: '',
        col2Width: 'col-12 col-md-4',
        col2Visibility: '',
        col2Order: '',
        col3Width: 'col-12 col-md-4',
        col3Visibility: '',
        col3Order: '',
        rowGutter: 'g-0',
        rowAlign: '',
        rowJustify: '',
    },
    slots: {
        col1: 'text',
        col2: 'text',
        col3: 'text',
    },
});
