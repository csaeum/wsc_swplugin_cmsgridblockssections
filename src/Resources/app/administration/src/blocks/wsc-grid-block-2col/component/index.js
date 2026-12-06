/*
 * This file is part of wsc_swplugin_cmsgridblockssections.
 *
 * (c) Christian Säum <Christian.Saeum@Web-SEO-Consulting.eu> - Web-SEO-Consulting.eu
 *
 * This source file is subject to the GNU Affero General Public License v3
 * that is bundled with this source code in the file LICENSE.
 */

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
