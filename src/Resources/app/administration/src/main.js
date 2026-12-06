/*
 * This file is part of wsc_swplugin_cmsgridblockssections.
 *
 * (c) Christian Säum <Christian.Saeum@Web-SEO-Consulting.eu> - Web-SEO-Consulting.eu
 *
 * This source file is subject to the GNU Affero General Public License v3
 * that is bundled with this source code in the file LICENSE.
 */

// Overrides für bestehende Shopware CMS-Komponenten
import './overrides/sw-cms-stage-section-selection';
import './overrides/sw-cms-section';
import './overrides/sw-cms-section-config';

// Geteilte Block-Config-Komponente
import './blocks/shared/wsc-cms-block-grid-config';

// Custom CMS Blocks (2–6 Spalten)
import './blocks/wsc-grid-block-2col';
import './blocks/wsc-grid-block-3col';
import './blocks/wsc-grid-block-4col';
import './blocks/wsc-grid-block-5col';
import './blocks/wsc-grid-block-6col';
