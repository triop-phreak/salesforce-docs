---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0785cfb26de80e7a82360066dbf77e59dd3705ce1ec6d7fc94064bb227b6822c
title: Editing $root.settings and $root.vlocityCPQ.features Variables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_editing__root_settings_and__root_vlocitycpq_features_variables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_editing__root_settings_and__root_vlocitycpq_features_variables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d72016dd60414c8a76084867b6ce2ef18f5c8f6ea1628c87c11bed61194f21b
description: In Winter '18, the UI settings for Industries CPQ have been moved from rootScope to a service. If you have custom templates that use $root.settings or $root.vlocityCPQ.features variables, you must some base files.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Editing $root.settings and $root.vlocityCPQ.features Variables

In Winter '18, the UI settings for Industries CPQ have been moved from `rootScope` to a service. If you have custom templates that use `$root.settings` or `$root.vlocityCPQ.features` variables, you must some base files.

- cpq-base-grid.html
- cpq-base-header.html
- cpq-base-header-card.html
- cpq-left-sidebar.html
- cpq-product-cart.html
- mobile-ret-cart.html

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d237335e81">
            <p style="margin-bottom:0;">Take These Files</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d237335e87">
            <p style="margin-bottom:0;">Make These Changes</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Take These Files" class="slds-cell-wrap" style="vertical-align:top;" headers="d237335e81 ">
            <p>cpq-base-grid.html</p>
            <p style="margin-bottom:0;">mobile-ret-cart.html</p>
          </td>

          <td data-label="Make These Changes" class="slds-cell-wrap" style="vertical-align:top;" headers="d237335e87 ">
            <ul>
              <li>
                <p>Delete the <code>initApiSettingsController</code> from the JavaScript
                  section.</p>
              </li>

              <li>
                <p>Delete references to the <code>initApiSettingsController</code>
                  controller; for example:</p>
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>vlocity.cardframework.registerModule.controller('initApiSettingsController', 
   ['$rootScope', function($rootScope) {
$rootScope.apiSettings = {
'addToCartAPIRequiresPricing': true,
'addToCartAPIRequiresValidation': true,
...
};
$rootScope.vlocityCPQ.features = {
enablePromotions : true,
...
};
}]);</code></pre>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Take These Files" class="slds-cell-wrap" style="vertical-align:top;" headers="d237335e81 ">
            <p style="margin-bottom:0;">cpq-base-header-card.html</p>
          </td>

          <td data-label="Make These Changes" class="slds-cell-wrap" style="vertical-align:top;" headers="d237335e87 ">
            <p style="margin-bottom:0;">Replace <code>$root.vlocityCPQ.features.enablePricing</code> with <code>attrs.enablePricing</code>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Take These Files" class="slds-cell-wrap" style="vertical-align:top;" headers="d237335e81 ">
            <p style="margin-bottom:0;">cpq-base-header.html</p>
          </td>

          <td data-label="Make These Changes" class="slds-cell-wrap" style="vertical-align:top;" headers="d237335e87 ">
            <ul>
              <li>
                <p>Update the <code>vloc-card</code> directive.</p>
              </li>

              <li>
                <p>Add the <code>enable-pricing</code> parameter:</p>
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>&lt;vloc-card enable-pricing="attrs.enablePricing"&gt;</code></pre>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Take These Files" class="slds-cell-wrap" style="vertical-align:top;" headers="d237335e81 ">
            <p>cpq-left-sidebar.html</p>
            <p style="margin-bottom:0;">cpq-product-cart.html:</p>
          </td>

          <td data-label="Make These Changes" class="slds-cell-wrap" style="vertical-align:top;" headers="d237335e87 ">
            <p style="margin-bottom:0;">Replace <code>$root.vlocityCPQ.features</code> with <code>importedScope.featureSettings</code>.</p>
          </td>

        </tr>
      </tbody>
    </table>