/*
 * This file is part of wsc_swplugin_cmsgridblockssections.
 *
 * (c) Christian Säum <Christian.Saeum@Web-SEO-Consulting.eu> - Web-SEO-Consulting.eu
 *
 * This source file is subject to the GNU Affero General Public License v3
 * that is bundled with this source code in the file LICENSE.
 */

import './component';
import './preview';

Shopware.Service('cmsService').registerCmsBlock({
    name: 'wsc-grid-block-2col',
    label: 'wsc.cms.blocks.grid2col.label',
    category: 'wsc-grid',
    component: 'sw-cms-block-wsc-grid-block-2col',
    previewComponent: 'sw-cms-preview-wsc-grid-block-2col',
    configComponent: 'wsc-cms-block-grid-config',
    defaultConfig: {
        marginBottom: null,
        marginTop: null,
        marginLeft: null,
        marginRight: null,
        sizingMode: 'boxed',
        col1Width: 'col-12 col-md-6',
        col1Visibility: '',
        col1Order: '',
        col2Width: 'col-12 col-md-6',
        col2Visibility: '',
        col2Order: '',
        rowGutter: 'g-0',
        rowAlign: '',
        rowJustify: '',
    },
    slots: {
        col1: 'text',
        col2: 'text',
    },
});
