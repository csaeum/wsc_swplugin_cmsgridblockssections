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
    name: 'wsc-grid-block-5col',
    label: 'wsc.cms.blocks.grid5col.label',
    category: 'wsc-grid',
    component: 'sw-cms-block-wsc-grid-block-5col',
    previewComponent: 'sw-cms-preview-wsc-grid-block-5col',
    configComponent: 'wsc-cms-block-grid-config',
    defaultConfig: {
        marginBottom: null,
        marginTop: null,
        marginLeft: null,
        marginRight: null,
        sizingMode: 'boxed',
        col1Width: 'col',
        col1Visibility: '',
        col1Order: '',
        col2Width: 'col',
        col2Visibility: '',
        col2Order: '',
        col3Width: 'col',
        col3Visibility: '',
        col3Order: '',
        col4Width: 'col',
        col4Visibility: '',
        col4Order: '',
        col5Width: 'col',
        col5Visibility: '',
        col5Order: '',
        rowGutter: 'g-0',
        rowAlign: '',
        rowJustify: 'row-cols-1 row-cols-md-3 row-cols-lg-5',
    },
    slots: {
        col1: 'text',
        col2: 'text',
        col3: 'text',
        col4: 'text',
        col5: 'text',
    },
});
