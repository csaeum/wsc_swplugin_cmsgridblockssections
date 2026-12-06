/*
 * This file is part of wsc_swplugin_cmsgridblockssections.
 *
 * (c) Christian Säum <Christian.Saeum@Web-SEO-Consulting.eu> - Web-SEO-Consulting.eu
 *
 * This source file is subject to the GNU Affero General Public License v3
 * that is bundled with this source code in the file LICENSE.
 */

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
