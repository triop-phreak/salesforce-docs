---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b4fc63179416e091d75213a2dc19b75cf10f3dca4ae3a15c8eb4e20ae26b044
title: Vlocity Cards for CPQ
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_vlocity_cards_for_cpq.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_vlocity_cards_for_cpq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26bba09ee04df45eeab7ed341a2c1b81f4fe29d44d20b27e2c84c92926753608
description: Industries Cart is Industries Communications' shopping-cart UI, developed using the Vlocity Cards Framework.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Vlocity Cards for CPQ

Industries Cart is Industries Communications' shopping-cart UI, developed using the Vlocity Cards Framework.

You can modify the appearance and behavior of the cart to customize it according to your specific business requirements. The Vlocity Cards Framework provides configurable cards, layouts, and templates, which are UI building blocks included out-of-the-box with the Salesforce Industries Communications managed package.

Layouts can call omnichannel web APIs to retrieve data. Templates and cards display that data. The cards-based CPQ user interface uses the HybridCPQ Visualforce page, not the typical Console Cards page.

You can use Assets Visualforce pages to render assets on the Account record detail pages. You can use the Review Order Cart read-only Visualforce page to render a read-only review cart on the Order record detail pages. Cards, templates, and layouts control these areas as well.

​Salesforce Industries Communications, Media, and Energy uses the following Cards, Layouts, and Templates.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

To implement Vlocity Cards for usage-based pricing for energy, see [Usage-Based Pricing for Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_enable_usage_pricing_for_industries_cpq.htm&release=264.0.0&type=5 "Before you start using the Multi-Site Quote and Order Capture feature, you must enable usage pricing.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d166053e61">
            <p style="margin-bottom:0;">Name</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d166053e67">
            <p style="margin-bottom:0;">Element</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d166053e73">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d166053e79">
            <p style="margin-bottom:0;">Related To</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d166053e85">
            <p style="margin-bottom:0;">Data Source</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_base_grid__layout_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-base-grid layout provides the underlying structure for the Assets and Review Cart cards-based Visualforce pages.">comp-assets-base-grid (layout)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">layout</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides structure for the cards-based Assets and Review Cart Visualforce pages.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_base_grid__template_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-base-grid template provides a space for the Assets and Review Cart cards-based Visualforce pages.">comp-assets-base-grid (template)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_base_grid__template_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-base-grid template provides a space for the Assets and Review Cart cards-based Visualforce pages.">comp-assets-base-grid (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides space for the cards-based Assets and Review Cart Visualforce pages.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_base_grid__layout_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-base-grid layout provides the underlying structure for the Assets and Review Cart cards-based Visualforce pages.">comp-assets-base-grid (layout)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_contract_layout.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-contract layout provides the structure for assets that are listed by contract on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-contract-layout</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">layout</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides structure for assets that are listed by contract on the cards-based Assets and Review Cart Visualforce pages.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_contract__template_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-contract template provides the space for assets that are listed by contract on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-contract (template)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_product_item__card_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-product-item card renders the space for products listed by contracts on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-product-item (card)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p>Dual</p>
            <p style="margin-bottom:0;">
              <code>getAssetsByContract</code>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_contract_load__template_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-contract-load template groups assets by contract IDs.">comp-assets-contract-load (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Groups assets by contract IDs.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_contract__card_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-contract card renders the date picker and other items in the header portion of the space that displays the assets on the cards-based Assets and Review Cart Visualforce pages, when the assets are grouped by contract.">comp-assets-contract (card)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">card</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Renders the date picker and other items in the header portion of the space that displays the assets in the cards-based Assets and Review Cart Visualforce pages, when assets are grouped by contract.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_products__template_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-products template renders the product assets.">comp-assets-products (template)</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_contract_layout.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-contract layout provides the structure for assets that are listed by contract on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-contract-layout</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_no_contract__card_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-no-contract card renders the date picker and other items in the header portion of the space that displays the assets on the cards-based Assets and Review Cart Visualforce pages, when the assets are not grouped by contract.">comp-assets-no-contract (card)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_no_contract_layout.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-no-contract-layout provides structure for assets that aren't associated with contracts on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-no-contract-layout</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_contract__template_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-contract template provides the space for assets that are listed by contract on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-contract (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides space for assets that are listed by contract on the cards-based Assets and Review Cart Visualforce pages.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_contract_layout.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-contract layout provides the structure for assets that are listed by contract on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-contract-layout</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_header_card__template_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-header-card template renders the top of the cards-based Assets and Review Cart Visualforce pages.">comp-assets-header-card (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Renders the banner at the top of the cards-based Assets and Review Cart Visualforce pages.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_header__card_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-header card, with the comp-assets-header-card template, renders the banner at the top of the cards-based Assets and Review Cart Visualforce pages.">comp-assets-header (card)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_header__layout_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-header layout provides the structure for the top of the cards-based Assets and Review Cart Visualforce pages.">comp-assets-header (layout)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_header__card_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-header card, with the comp-assets-header-card template, renders the banner at the top of the cards-based Assets and Review Cart Visualforce pages.">comp-assets-header (card)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">card</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">With the comp-assets-header-card template, renders the banner at the top of the cards-based Assets and Review Cart Visualforce pages.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_header_card__template_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-header-card template renders the top of the cards-based Assets and Review Cart Visualforce pages.">comp-assets-header-card (template)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_header__layout_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-header layout provides the structure for the top of the cards-based Assets and Review Cart Visualforce pages.">comp-assets-header (layout)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_header__layout_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-header layout provides the structure for the top of the cards-based Assets and Review Cart Visualforce pages.">comp-assets-header (layout)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">layout</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the structure for the banner at the top of the cards-based Assets and Review Cart Visualforce pages.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p>Dual</p>
            <p style="margin-bottom:0;">
              <code>getAccounts</code>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the space for the banner in the cards-based Assets and Review Cart Visualforce pages.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_header__layout_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-header layout provides the structure for the top of the cards-based Assets and Review Cart Visualforce pages.">comp-assets-header (layout)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_header__card_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-header card, with the comp-assets-header-card template, renders the banner at the top of the cards-based Assets and Review Cart Visualforce pages.">comp-assets-header (card)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_info_panel__layout_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-info-panel layout provides the structure for the info panel in the cards-based Assets and Review Cart Visualforce pages.">comp-assets-info-panel (layout)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">layout</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the structure for the info panel in the cards-based Assets and Review Cart Visualforce pages.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_info_panel__template_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-info-panel template renders the information panel in the cards-based Assets and Review Cart Visualforce pages.">comp-assets-info-panel (template)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_info_panel__template_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-info-panel template renders the information panel in the cards-based Assets and Review Cart Visualforce pages.">comp-assets-info-panel (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Renders the info panel in the cards-based Assets and Review Cart Visualforce pages.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_info_panel__layout_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-info-panel layout provides the structure for the info panel in the cards-based Assets and Review Cart Visualforce pages.">comp-assets-info-panel (layout)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_load__template_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-load template renders the space for assets that are not grouped by contract in the cards-based Assets and Review Cart Visualforce pages.">comp-assets-load (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Renders the space for assets that are not grouped by contract in the cards-based Assets and Review Cart Visualforce pages.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_products__layout_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-products layout provides the structure for the space for assets that are in the cards-based Assets and Review Cart Visualforce pages.">comp-assets-products (layout)</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_contract__card_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-contract card renders the date picker and other items in the header portion of the space that displays the assets on the cards-based Assets and Review Cart Visualforce pages, when the assets are grouped by contract.">comp-assets-contract (card)</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_no_contract__card_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-no-contract card renders the date picker and other items in the header portion of the space that displays the assets on the cards-based Assets and Review Cart Visualforce pages, when the assets are not grouped by contract.">comp-assets-no-contract (card)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_no_contract_layout.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-no-contract-layout provides structure for assets that aren't associated with contracts on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-no-contract-layout</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_no_contract_layout.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-no-contract-layout provides structure for assets that aren't associated with contracts on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-no-contract-layout</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">layout</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides structure for assets that are not associated with contracts on the cards-based Assets and Review Cart Visualforce pages.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_no_contract__template_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-no-contract template provides space for assets that are not associated with contracts on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-no-contract (template)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_product_item__card_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-product-item card renders the space for products listed by contracts on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-product-item (card)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p>Dual</p>
            <p style="margin-bottom:0;">
              <code>getAssetsByAccount</code>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_no_contract__card_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-no-contract card renders the date picker and other items in the header portion of the space that displays the assets on the cards-based Assets and Review Cart Visualforce pages, when the assets are not grouped by contract.">comp-assets-no-contract (card)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">card</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Renders the date picker and other items in the header portion of the space that displays the assets in the cards-based Assets and Review Cart Visualforce pages, when assets are not grouped by contract.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_load__template_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-load template renders the space for assets that are not grouped by contract in the cards-based Assets and Review Cart Visualforce pages.">comp-assets-load (template)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">Sample</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_no_contract__template_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-no-contract template provides space for assets that are not associated with contracts on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-no-contract (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides space for assets that are not associated with contracts on the cards-based Assets and Review Cart Visualforce pages.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_no_contract_layout.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-no-contract-layout provides structure for assets that aren't associated with contracts on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-no-contract-layout</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;"> comp-assets-product-children (layout)
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">layout</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the structure for each child product item on the cards-based Assets and Review Cart Visualforce pages.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_product_children__template_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-product-children template provides the space for each child product item on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-product-children (template)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_product_item_child__card_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-product-item-child card renders each child product on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-product-item-child (card)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">Parent</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_product_children__template_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-product-children template provides the space for each child product item on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-product-children (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the space for each child product item on the cards-based Assets and Review Cart Visualforce pages.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">comp-assets-product-children (layout)
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_product_item_child__card_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-product-item-child card renders each child product on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-product-item-child (card)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">card</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Renders each child product on the cards-based Assets and Review Cart Visualforce pages.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_product_item__template_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-product-item template provides the space for products listed by contracts on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-product-item (template)</a>
            </p>
            <p style="margin-bottom:0;">comp-assets-product-children (layout)
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_product_item_child__template_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-product-item-child template displays the details of the child element in an asset bundle in the cards-based Assets and Review Cart Visualforce pages.">comp-assets-product-item-child (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Displays the details of the child element in an asset bundle in the cards-based Assets and Review Cart Visualforce pages.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;"> comp-assets-product-children (layout)
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_product_item__card_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-product-item card renders the space for products listed by contracts on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-product-item (card)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">card</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Renders the space for products listed by contracts on the cards-based Assets and Review Cart Visualforce pages.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_product_item__template_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-product-item template provides the space for products listed by contracts on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-product-item (template)</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_card_blank__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-card-blank template is an empty template. You can use cpq-card-blank to create a custom view in the cpq-product-cart-item card state.">cpq-card-blank (template)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_contract_layout.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-contract layout provides the structure for assets that are listed by contract on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-contract-layout</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_product_item__template_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-product-item template provides the space for products listed by contracts on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-product-item (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the space for products listed by contracts on the cards-based Assets and Review Cart Visualforce pages.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_product_item__card_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-product-item card renders the space for products listed by contracts on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-product-item (card)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_product_item_child__card_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-product-item-child card renders each child product on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-product-item-child (card)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_products__layout_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-products layout provides the structure for the space for assets that are in the cards-based Assets and Review Cart Visualforce pages.">comp-assets-products (layout)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">layout</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the structure for the space for assets that are not grouped by contract in the cards-based Assets and Review Cart Visualforce pages.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_products__template_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-products template renders the product assets.">comp-assets-products (template)</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_contract__card_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-contract card renders the date picker and other items in the header portion of the space that displays the assets on the cards-based Assets and Review Cart Visualforce pages, when the assets are grouped by contract.">comp-assets-contract (card)</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_no_contract__card_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-no-contract card renders the date picker and other items in the header portion of the space that displays the assets on the cards-based Assets and Review Cart Visualforce pages, when the assets are not grouped by contract.">comp-assets-no-contract (card)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_no_contract_layout.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-no-contract-layout provides structure for assets that aren't associated with contracts on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-no-contract-layout</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_products__layout_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-products layout provides the structure for the space for assets that are in the cards-based Assets and Review Cart Visualforce pages.">comp-assets-products (layout)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Renders the header portion of the space that displays the assets in the cards-based Assets and Review Cart Visualforce pages.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_contract__card_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-contract card renders the date picker and other items in the header portion of the space that displays the assets on the cards-based Assets and Review Cart Visualforce pages, when the assets are grouped by contract.">comp-assets-contract (card)</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_no_contract__card_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-no-contract card renders the date picker and other items in the header portion of the space that displays the assets on the cards-based Assets and Review Cart Visualforce pages, when the assets are not grouped by contract.">comp-assets-no-contract (card)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_no_contract_layout.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-no-contract-layout provides structure for assets that aren't associated with contracts on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-no-contract-layout</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_promotions_card.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-promotions-card Renders the products on the Promotions tab on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-promotions-card</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">card</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Renders the products on the <strong class="uicontrol">Promotions</strong> tab on the cards-based Assets and Review Cart Visualforce pages.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_promotions__layout_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-promotions layout provides the structure for the Promotions tab on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-promotions (layout)</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_promotions__template_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-promotions template provides the space for the Promotions tab on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-promotions (template)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_card_blank__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-card-blank template is an empty template. You can use cpq-card-blank to create a custom view in the cpq-product-cart-item card state.">cpq-card-blank (template)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_promotions__layout_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-promotions layout provides the structure for the Promotions tab on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-promotions (layout)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">layout</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the structure for the <strong class="uicontrol">Promotions</strong> tab on the cards-based Assets and Review Cart Visualforce pages.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_promotions__template_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-promotions template provides the space for the Promotions tab on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-promotions (template)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_promotions_card.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-promotions-card Renders the products on the Promotions tab on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-promotions-card</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p>Dual</p>
            <p style="margin-bottom:0;">
              <code>getAppliedPromotionsByAccount</code>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_promotions__template_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-promotions template provides the space for the Promotions tab on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-promotions (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the space for the <strong class="uicontrol">Promotions</strong> tab on the cards-based Assets and Review Cart Visualforce pages.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_promotions__layout_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-promotions layout provides the structure for the Promotions tab on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-promotions (layout)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_promotions_card.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-promotions-card Renders the products on the Promotions tab on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-promotions-card</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_cart_review_base_grid__layout_.htm&amp;release=264.0.0&amp;type=5" title="The comp-cart-review-base-grid layout provides the structure for the Review Cart Visualforce page.">comp-cart-review-base-grid (layout)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">layout</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the structure for the Review Cart Visualforce page.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_cart_review_base_grid__template_.htm&amp;release=264.0.0&amp;type=5" title="The comp-cart-review-base-grid template provides the space for the Review Cart Visualforce page.">comp-cart-review-base-grid (template)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_cart_review_base_grid__template_.htm&amp;release=264.0.0&amp;type=5" title="The comp-cart-review-base-grid template provides the space for the Review Cart Visualforce page.">comp-cart-review-base-grid (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the space for the Review Cart Visualforce page.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_cart_review_base_grid__layout_.htm&amp;release=264.0.0&amp;type=5" title="The comp-cart-review-base-grid layout provides the structure for the Review Cart Visualforce page.">comp-cart-review-base-grid (layout)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_cart_review__layout_.htm&amp;release=264.0.0&amp;type=5" title="The comp-cart-review layout provides the structure for the main panel of the Review Cart Visualforce page.">comp-cart-review (layout)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">layout</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the structure for the main panel of the Review Cart Visualforce page.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_cart_review__template_.htm&amp;release=264.0.0&amp;type=5" title="The comp-cart-review template provides the space for the main panel of the Review Cart Visualforce page.">comp-cart-review (template)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_product_item__card_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-product-item card renders the space for products listed by contracts on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-product-item (card)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p>Dual</p>
            <p style="margin-bottom:0;">
              <code>getCartsItems</code>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_cart_review__template_.htm&amp;release=264.0.0&amp;type=5" title="The comp-cart-review template provides the space for the main panel of the Review Cart Visualforce page.">comp-cart-review (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the space for the main panel of the Review Cart Visualforce page.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_cart_review__layout_.htm&amp;release=264.0.0&amp;type=5" title="The comp-cart-review layout provides the structure for the main panel of the Review Cart Visualforce page.">comp-cart-review (layout)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_base_grid__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-base-grid layout provides the underlying structure for the CPQ interface. The template provides a three-column interface with the header bar at the top of the page and a total bar at the bottom of the page.">cpq-base-grid (layout)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">layout</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the underlying structure for the CPQ interface.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_base_grid__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-base-grid template provides a three-column cart interface with the header bar at the top of the page and the total bar at the bottom of the page.">cpq-base-grid (template)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_base_grid__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-base-grid template provides a three-column cart interface with the header bar at the top of the page and the total bar at the bottom of the page.">cpq-base-grid (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides a three-column cart interface with the total bar along the bottom of the page.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_base_grid__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-base-grid layout provides the underlying structure for the CPQ interface. The template provides a three-column interface with the header bar at the top of the page and a total bar at the bottom of the page.">cpq-base-grid (layout)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_base_header_card__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-base-header-card template provides the structure for the cart header.">cpq-base-header-card (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the text and buttons and their format for the cart header.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_header__card_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-header-card displays the content of the cart header. This card has three states.">cpq-header (card)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_base_header_payment_choice__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-base-header-payment-choice layout calls the getListsOfValues API to provide the user payment choices in Industries Cart.">cpq-base-header-payment-choice (layout)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">layout</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Calls the <code>getListsOfValues</code> API to provide the user payment choices in Industries Cart.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_base_header_payment_choice__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-base-header-payment-choice template renders the Payment Choice drop-down list in Industries Cart.">cpq-base-header-payment-choice (template)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p>Dual</p>
            <p style="margin-bottom:0;">
              <code>getListsOfValues</code>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_base_header_payment_choice__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-base-header-payment-choice template renders the Payment Choice drop-down list in Industries Cart.">cpq-base-header-payment-choice (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Renders the <strong class="uicontrol">Payment Choice</strong> drop-down list in Industries Cart.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_base_header_payment_choice__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-base-header-payment-choice layout calls the getListsOfValues API to provide the user payment choices in Industries Cart.">cpq-base-header-payment-choice (layout)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_base_header_pricelist__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-base-header-pricelist layout renders the picklist that displays the price lists in the upper left corner of Industries Cart.">cpq-base-header-pricelist (layout)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">layout</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Renders the picklist that displays the price lists in the upper left corner of Industries Cart.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_base_header_pricelist__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-base-header-pricelist template calls changePricelist to assign the price list the agent selects.">cpq-base-header-pricelist (template)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p>Dual</p>
            <p style="margin-bottom:0;">
              <code>getPriceLists</code>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_base_header_pricelist__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-base-header-pricelist template calls changePricelist to assign the price list the agent selects.">cpq-base-header-pricelist (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Calls <code>changePricelist</code> to assign the price list the agent selects.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_base_header_pricelist__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-base-header-pricelist layout renders the picklist that displays the price lists in the upper left corner of Industries Cart.">cpq-base-header-pricelist (layout)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">
              <code>changePricelist</code>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_base_header__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-base-header template provides the structure of the cart header.">cpq-base-header (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the structure for the cart header.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_header__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-header layout provides the header for the cart.">cpq-header (layout)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_header__card_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-header-card displays the content of the cart header. This card has three states.">cpq-header (card)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_base_theme_variables__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-base-theme variables template contains CSS variables that are used in other templates.">cpq-base-theme-variables</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Contains CSS variables used in other templates.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_base_variables__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-base-variables template contains CSS variables used in other templates and themes.">cpq-base-variables</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Contains CSS variables used in other templates and themes.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_base_theme_variables__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-base-theme variables template contains CSS variables that are used in other templates.">cpq-base-theme-variables</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_card_blank__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-card-blank template is an empty template. You can use cpq-card-blank to create a custom view in the cpq-product-cart-item card state.">cpq-card-blank (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Empty template to create a custom view.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_cart_promotions__card_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-cart-promotions card renders each individual applied promotion in the cart.">cpq-cart-applied-promotions-card and cpq-cart-promotions (card)</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item__card_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart-item card displays each line item in a cart.">cpq-product-cart-item (card)</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_product_item__card_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-product-item card renders the space for products listed by contracts on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-product-item (card)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_promotions_card.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-promotions-card Renders the products on the Promotions tab on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-promotions-card</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_card_mixin__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-card-mixin template displays the bundle hierarchy in Industries Cart.">cpq-card-mixin (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Displays the bundle hierarchy in Industries Cart.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_product_item_child__card_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-product-item-child card renders each child product on the cards-based Assets and Review Cart Visualforce pages.">comp-assets-product-item-child (card)</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_product_item_child__template_.htm&amp;release=264.0.0&amp;type=5" title="The comp-assets-product-item-child template displays the details of the child element in an asset bundle in the cards-based Assets and Review Cart Visualforce pages.">comp-assets-product-item-child (template)</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item_child__card_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart-item-child card displays each child-level product line item in Industries Cart.">cpq-product-cart-item-child (card)</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item_child__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart-item-child layout displays child-level product information in Industries Cart.">cpq-product-cart-item-child (layout)</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item_child__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart-item-child template provides the structure for the child-level product information in the cart.">cpq-product-cart-item-child (template)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart-item template provides the structure for the Line Item Details dialog box.">cpq-product-cart-item (template)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_cart_item_detail__card_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-cart-item-detail card renders the information in the Line Item Details dialog box. Each card contains the information for one product, or line item, in the cart. Use the line item details to modify the attributes of any item inline.">cpq-cart-item-detail (card)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">card</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Renders the information in the <strong class="uicontrol">Line Item Details</strong> dialog box.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_cart_item_detail__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-cart-item detail layout provides the interface for the Line Item Details dialog box.">cpq-cart-item-detail (layout)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart-item template provides the structure for the Line Item Details dialog box.">cpq-product-cart-item (template)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_cart_item_detail__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-cart-item detail layout provides the interface for the Line Item Details dialog box.">cpq-cart-item-detail (layout)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">layout</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the interface for the <strong class="uicontrol">Line Item Details</strong> dialog box.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_cart_item_details__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-cart-items-details template provides the structure for the cards in the Line Items Details dialog box.">cpq-cart-item-details (template)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_cart_item_detail__card_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-cart-item-detail card renders the information in the Line Item Details dialog box. Each card contains the information for one product, or line item, in the cart. Use the line item details to modify the attributes of any item inline.">cpq-cart-item-detail (card)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p>
              <code>getCartsItems</code>
            </p>
            <p style="margin-bottom:0;">or cpq-cart-item-details card</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_cart_item_details__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-cart-items-details template provides the structure for the cards in the Line Items Details dialog box.">cpq-cart-item-details (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the structure for the cards in the <strong class="uicontrol">Line Items Details</strong> dialog box.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_cart_item_lookup__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-cart-item-lookup layout renders the Cart Item Lookup Field dialog box.">cpq-cart-item-lookup (layout)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_cart_item_detail__card_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-cart-item-detail card renders the information in the Line Item Details dialog box. Each card contains the information for one product, or line item, in the cart. Use the line item details to modify the attributes of any item inline.">cpq-cart-item-detail (card)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_cart_item_lookup__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-cart-item-lookup layout renders the Cart Item Lookup Field dialog box.">cpq-cart-item-lookup (layout)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">layout</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the <strong class="uicontrol">Cart Item Lookup Field</strong> dialog box.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_cart_item_lookup__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-cart-item-lookup template provides the structure and user interface elements for the Cart Item Lookup Field dialog box.">cpq-cart-item-lookup (template)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">
              <code>getAvailableSites</code>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_cart_item_lookup__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-cart-item-lookup template provides the structure and user interface elements for the Cart Item Lookup Field dialog box.">cpq-cart-item-lookup (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the structure for the <strong class="uicontrol">Cart Item Lookup Field</strong> dialog box.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_cart_item_lookup__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-cart-item-lookup layout renders the Cart Item Lookup Field dialog box.">cpq-cart-item-lookup (layout)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_cart_promotions__card_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-cart-promotions card renders each individual applied promotion in the cart.">cpq-cart-promotions (card)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">card</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Renders each individual applied promotion in the cart.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_cart_promotions__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-cart-promotions layout renders the list of applied promotions in the cart.">cpq-cart-promotions (layout)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_card_blank__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-card-blank template is an empty template. You can use cpq-card-blank to create a custom view in the cpq-product-cart-item card state.">cpq-card-blank (template)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_cart_promotions__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-cart-promotions layout renders the list of applied promotions in the cart.">cpq-cart-promotions (layout)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">layout</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Renders the list of applied promotions in the cart.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_cart_promotions__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-cart-promotions template retrieves the list of applied promotions in the cart.">cpq-cart-promotions (template)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_cart_promotions__card_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-cart-promotions card renders each individual applied promotion in the cart.">cpq-cart-promotions (card)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p>Dual</p>
            <p style="margin-bottom:0;">
              <code>getPromotionsAppliedToCart</code>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_cart_promotions__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-cart-promotions template retrieves the list of applied promotions in the cart.">cpq-cart-promotions (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Retrieves the list of applied promotions in the cart.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_cart_promotions__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-cart-promotions layout renders the list of applied promotions in the cart.">cpq-cart-promotions (layout)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_config_attr_custom_action_template1_and_cpq_config_attr_custom_action_template2.htm&amp;release=264.0.0&amp;type=5" title="The cpq-config-attr-custom-action-template1 and cpq-config-attr-custom-action-template 2 templates support custom actions in the Industries Cart information panel. Specifically, these templates add a lookup field for a phone number.">cpq-config-attr-custom-action-template1 and cpq-config-attr-custom-action-template2</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Created to support custom actions in the Industries Cart information panel. Adds functionality with a lookup field for a phone number.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">none</p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_header__card_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-header-card displays the content of the cart header. This card has three states.">cpq-header (card)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">card</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Displays the cart header content.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_base_header_card__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-base-header-card template provides the structure for the cart header.">cpq-base-header-card (template)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_header__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-header layout provides the header for the cart.">cpq-header (layout)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">
              <code>getCarts</code>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_header__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-header layout provides the header for the cart.">cpq-header (layout)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">layout</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the header for the cart.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_base_header__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-base-header template provides the structure of the cart header.">cpq-base-header (template)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_header__card_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-header-card displays the content of the cart header. This card has three states.">cpq-header (card)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_input_custom_template_sample.htm&amp;release=264.0.0&amp;type=5" title="The cpq-input-custom-template-sample template is an example of a custom template for a field.">cpq-input-custom-template-sample</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Sample template to show how to provide a custom template for a field in the Industries Cart information panel.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">none</p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_left_sidebar__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-left-sidebar layout displays the Products list and Promotions list in Industries Cart.">cpq-left-sidebar (layout)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">layout</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Displays the sidebar that contains the <strong class="uicontrol">Product</strong> list and <strong class="uicontrol">Promotions</strong> list.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_left_sidebar__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-left-sidebar template is a wrapper for the cpq-product-list and cpq-promotions-list cards and layouts.">cpq-left-sidebar (template)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_left_sidebar__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-left-sidebar template is a wrapper for the cpq-product-list and cpq-promotions-list cards and layouts.">cpq-left-sidebar (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides structure for the <strong class="uicontrol">Product</strong> list and <strong class="uicontrol">Promotions</strong> list in Industries Cart.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_left_sidebar__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-left-sidebar layout displays the Products list and Promotions list in Industries Cart.">cpq-left-sidebar (layout)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">cpq-mixin</p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Generates padding styles for the product name in a hierarchy in Industries Cart.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">All templates</p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">cpq-product-card-config-card</p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">card</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Contains the editable fields that the user can update on the product configuration panel.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_config__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart-config template provides the structure for the configuration panel in the cart.">cpq-product-cart-config (template)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_config__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart-config layout renders the configuration panel in the cart, including only the close and Save buttons.">cpq-product-cart-config (layout)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_config__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart-config layout renders the configuration panel in the cart, including only the close and Save buttons.">cpq-product-cart-config (layout)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">layout</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Renders the configuration panel in the cart.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_config__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart-config template provides the structure for the configuration panel in the cart.">cpq-product-cart-config (template)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_config__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart-config template provides the structure for the configuration panel in the cart.">cpq-product-cart-config (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the structure for the configuration panel in the cart.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_config__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart-config layout renders the configuration panel in the cart, including only the close and Save buttons.">cpq-product-cart-config (layout)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item_cell_detail__flyout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart-item-cell-detail flyout displays the Price Details dialog box.">cpq-product-cart-item-cell-detail (flyout)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">flyout</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Displays the <strong class="uicontrol">Price Details</strong> dialog box.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item_cell_detail__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart-item-cell-detail template provides the structure for the Price Details dialog box.">cpq-product-cart-item-cell-detail (template)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item_cell_detail__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart-item-cell-detail template provides the structure for the Price Details dialog box.">cpq-product-cart-item-cell-detail (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides structure for the <strong class="uicontrol">Price Details</strong> dialog box.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">&nbsp;</td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item_cell_payment_choice__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart-item-cell-payment-choice template renders the Payment Choice drop-down list for a single line item in Industries Cart.">cpq-product-cart-item-cell-payment-choice (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Renders the <strong class="uicontrol">Payment Choice</strong> drop-down list for a single line item in Industries Cart.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item_cell_payment_choice__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart-item-cell-payment-choice template renders the Payment Choice drop-down list for a single line item in Industries Cart.">cpq-product-cart-item-cell-payment-choice (template)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item_cell_pricing__flyout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart-item-cell-pricing flyout displays the Apply Adjustment dialog box.">cpq-product-cart-item-cell-pricing (flyout)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">flyout</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Displays the <strong class="uicontrol">Apply Discount</strong> dialog box</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item_cell_pricing__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart-item-cell-pricing template provides the structure for the Apply Adjustment dialog box.">cpq-product-cart-item-cell-pricing (template)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item_cell_pricing__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart-item-cell-pricing template provides the structure for the Apply Adjustment dialog box.">cpq-product-cart-item-cell-pricing (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides structure for the <strong class="uicontrol">Apply Discount</strong> dialog box.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item_cell_pricing__flyout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart-item-cell-pricing flyout displays the Apply Adjustment dialog box.">cpq-product-cart-item-cell-pricing (flyout)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item_child__card_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart-item-child card displays each child-level product line item in Industries Cart.">cpq-product-cart-item-child (card)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">card</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Renders each child-level line item in Industries Cart.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item_child__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart-item-child template provides the structure for the child-level product information in the cart.">cpq-product-cart-item-child (template)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item_child__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart-item-child layout displays child-level product information in Industries Cart.">cpq-product-cart-item-child (layout)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">layout</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Displays child-level product information in Industries Cart.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item_child__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart-item-child template provides the structure for the child-level product information in the cart.">cpq-product-cart-item-child (template)</a>
            </p>
            <p style="margin-bottom:0;">cpq-cart-item-child-products card</p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">Parent</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item_child__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart-item-child template provides the structure for the child-level product information in the cart.">cpq-product-cart-item-child (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the structure for the child-level product information in Industries Cart.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item_child__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart-item-child layout displays child-level product information in Industries Cart.">cpq-product-cart-item-child (layout)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p>OBSOLETE</p>
            <p style="margin-bottom:0;">cpq-product-cart-item-delete</p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">&nbsp;</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">&nbsp;</td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">&nbsp;</td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item__card_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart-item card displays each line item in a cart.">cpq-product-cart-item (card)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">card</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Displays each line item in a cart.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart layout renders the cart, including any relevant error messages.">cpq-product-cart (layout)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart-item template provides the structure for the Line Item Details dialog box.">cpq-product-cart-item (template)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart-item template provides the structure for the Line Item Details dialog box.">cpq-product-cart-item (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the structure for the <strong class="uicontrol">Line Item Details</strong> dialog box.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_cart_item_detail__card_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-cart-item-detail card renders the information in the Line Item Details dialog box. Each card contains the information for one product, or line item, in the cart. Use the line item details to modify the attributes of any item inline.">cpq-cart-item-detail (card)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart-item template provides the structure for the Line Item Details dialog box.">cpq-product-cart-item (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the structure for each line item in the cart. Display the root level product information in the cart.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item__card_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart-item card displays each line item in a cart.">cpq-product-cart-item (card)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart layout renders the cart, including any relevant error messages.">cpq-product-cart (layout)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">layout</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the structure for the product cart.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart template provides the structure for the cart.">cpq-product-cart (template)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item__card_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart-item card displays each line item in a cart.">cpq-product-cart-item (card)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">
              <code>getCartsItems</code>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart template provides the structure for the cart.">cpq-product-cart (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the structure for the cart.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-cart layout renders the cart, including any relevant error messages.">cpq-product-cart (layout)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_config_custom_action__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-config-custom-action layout can render custom actions in the CPQ user interface. You can use the cpq-product-config-custom-action layout when you must customize the default look and feel of a field, or when you must add your own custom implementation. You can also use this layout when an attribute requires an external data source to populate it. For example, for a telephone reservation, you can call out to an external system.">cpq-product-config-custom-action</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">layout</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Renders custom actions in the CPQ user interface.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_config_custom_action__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-config-custom-action template is associated with the cpq-product-config-custom-action layout. It provides a very basic structure on which you can base custom actions.">cpq-product-config-custom-action (template)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">Custom</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_config_custom_action__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-config-custom-action template is associated with the cpq-product-config-custom-action layout. It provides a very basic structure on which you can base custom actions.">cpq-product-config-custom-action (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides a very basic structure on which you can base custom actions.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_config_custom_action__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-config-custom-action layout can render custom actions in the CPQ user interface. You can use the cpq-product-config-custom-action layout when you must customize the default look and feel of a field, or when you must add your own custom implementation. You can also use this layout when an attribute requires an external data source to populate it. For example, for a telephone reservation, you can call out to an external system.">cpq-product-config-custom-action</a> layout</p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_details__card_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-details card displays the details for one product in the Product Details dialog box.">cpq-product-details (card)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">card</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Displays the details for one product in the <strong class="uicontrol">Product Details</strong> dialog box.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_item_more__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-item-more layout renders the Product Details dialog box.">cpq-product-item-more (layout)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_item_details__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-item-details template provides the structure for each product in the Product Details dialog box.">cpq-product-item-details (template)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_filters__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-filters layout renders the filterable attributes list panel, including the Reset and Apply buttons.">cpq-product-filters (layout)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">layout</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Renders the filterable attributes list panel, including the <strong class="uicontrol">Reset</strong> and <strong class="uicontrol">Apply</strong> buttons.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_filters__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-filters template provides the structure for the filterable attributes list panel, including the Reset and Apply buttons.">cpq-product-filters (template)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">
              <code>getCartsAttributes</code>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_filters__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-filters template provides the structure for the filterable attributes list panel, including the Reset and Apply buttons.">cpq-product-filters (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Renders the filterable attributes list panel, including the <strong class="uicontrol">Reset</strong> and <strong class="uicontrol">Apply</strong> buttons.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_filters__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-filters layout renders the filterable attributes list panel, including the Reset and Apply buttons.">cpq-product-filters (layout)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_item_details__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-item-details template provides the structure for each product in the Product Details dialog box.">cpq-product-item-details (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the structure for each product in the <strong class="uicontrol">Product Details</strong> dialog box.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_details__card_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-details card displays the details for one product in the Product Details dialog box.">cpq-product-details (card)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_item_more__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-item-more layout renders the Product Details dialog box.">cpq-product-item-more (layout)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p>layout</p>
            <p style="margin-bottom:0;">flyout</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Renders the <strong class="uicontrol">Product Details</strong> dialog box.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_item_more__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-item-more template provides the base structure for the Product Details dialog box.">cpq-product-item-more (template)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_details__card_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-details card displays the details for one product in the Product Details dialog box.">cpq-product-details (card)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">
              <code>getCartsProducts</code>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_item_more__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-item-more template provides the base structure for the Product Details dialog box.">cpq-product-item-more (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the base structure for the <strong class="uicontrol">Product Details</strong> dialog box.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_item_more__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-item-more layout renders the Product Details dialog box.">cpq-product-item-more (layout)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_item__card_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-item card displays each product in the product list the cart.">cpq-product-item (card)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">card</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Displays each product in the product list in the cart.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_list__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-list layout renders the product list in the cart.">cpq-product-list (layout)</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_item__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-item template provides the structure for each product in the product list in the cart.">cpq-product-item (template)</a>
            </p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_item_more__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-item-more template provides the base structure for the Product Details dialog box.">cpq-product-item-more (template)</a> flyout</p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_item__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-item template provides the structure for each product in the product list in the cart.">cpq-product-item (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the structure for each product in the product list in the cart.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_item__card_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-item card displays each product in the product list the cart.">cpq-product-item (card)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_list__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-list layout renders the product list in the cart.">cpq-product-list (layout)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">layout</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Renders the product list in the cart, including the search box and filter.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_list__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-list template provides the structure for the product list in the cart.">cpq-product-list (template)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_item__card_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-item card displays each product in the product list the cart.">cpq-product-item (card)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">
              <code>getCartsProducts</code>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_list__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-list template provides the structure for the product list in the cart.">cpq-product-list (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the structure for the product list in the cart.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_list__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-product-list layout renders the product list in the cart.">cpq-product-list (layout)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_promotion_item__card_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-promotion-item card renders each individual promotion line item in Industries Cart.">cpq-promotion-item (card)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">card</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Renders each individual promotion line item in Industries Cart.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_promotions_list__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-promotions-list layout renders the Promotions list in Industries Cart.">cpq-promotions-list (layout)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_promotion_item__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-promotion-item template provides the structure for an individual promotion line item in Industries Cart.">cpq-promotion-item (template)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_promotion_item__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-promotion-item template provides the structure for an individual promotion line item in Industries Cart.">cpq-promotion-item (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the structure for an individual promotion line item in Industries Cart.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_promotion_item__card_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-promotion-item card renders each individual promotion line item in Industries Cart.">cpq-promotion-item (card)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_promotions_list__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-promotions-list layout renders the Promotions list in Industries Cart.">cpq-promotions-list (layout)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">layout</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Renders the <strong class="uicontrol">Promotions</strong> list in Industries Cart.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_promotions_list__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-promotions-list template provides the structure for the Promotions list in Industries Cart.">cpq-promotions-list (template)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_promotion_item__card_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-promotion-item card renders each individual promotion line item in Industries Cart.">cpq-promotion-item (card)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p>Dual</p>
            <p style="margin-bottom:0;">
              <code>getCartsPromotions</code>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_promotions_list__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-promotions-list template provides the structure for the Promotions list in Industries Cart.">cpq-promotions-list (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the structure for the <strong class="uicontrol">Promotions</strong> list in Industries Cart.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_promotions_list__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-promotions-list layout renders the Promotions list in Industries Cart.">cpq-promotions-list (layout)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_slds_prompt__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-slds-prompt layout contains the cpq-slds-prompt template, which can be customized to create prompts in Industries Cart.">cpq-slds-prompt (layout)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">layout</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the container for the template to customize prompts in Industries Cart</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_slds_prompt__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-slds-prompt template enables you to customize prompts in Industries Cart.">cpq-slds-prompt (template)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_slds_prompt__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-slds-prompt template enables you to customize prompts in Industries Cart.">cpq-slds-prompt (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Enables customizing prompts in Industries Cart.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_slds_prompt__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-slds-prompt layout contains the cpq-slds-prompt template, which can be customized to create prompts in Industries Cart.">cpq-slds-prompt (layout)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_theme_variables__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-theme-variables template contains variables used in other templates.">cpq-theme-variables</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Contains CSS variables used in other templates.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">all CPQ templates</p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_total_bar_card.htm&amp;release=264.0.0&amp;type=5" title="The cpq-total-bar-card card renders the total bar in the cart.">cpq-total-bar-card</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">card</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Renders the total bar in the cart.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_total_card__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-total-card template provides the text and buttons, as well as their styling, for the total bar in the cart.">cpq-total-card (template)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_total_bar__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-total-bar layout renders the total bar in the cart.">cpq-total-bar (layout)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_total_bar__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-total-bar layout renders the total bar in the cart.">cpq-total-bar (layout)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">layout</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Renders the total bar in the cart.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_total_bar__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-total-bar template provides the structure for the total bar in the cart.">cpq-total-bar (template)</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_total_bar_card.htm&amp;release=264.0.0&amp;type=5" title="The cpq-total-bar-card card renders the total bar in the cart.">cpq-total-bar-card</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">
              <code>getCarts</code>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_total_bar__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-total-bar template provides the structure for the total bar in the cart.">cpq-total-bar (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the structure for the total bar in the cart.</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_total_bar__layout_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-total-bar layout renders the total bar in the cart.">cpq-total-bar (layout)</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e61 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_total_card__template_.htm&amp;release=264.0.0&amp;type=5" title="The cpq-total-card template provides the text and buttons, as well as their styling, for the total bar in the cart.">cpq-total-card (template)</a>
            </p>
          </td>

          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e67 ">
            <p style="margin-bottom:0;">template</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e73 ">
            <p style="margin-bottom:0;">Provides the text and buttons, as well as their styling, for the total bar in the cart</p>
          </td>

          <td data-label="Related To" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e79 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.comms_cpq_total_bar_card.htm&amp;release=264.0.0&amp;type=5" title="The cpq-total-bar-card card renders the total bar in the cart.">cpq-total-bar-card</a>
            </p>
          </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d166053e85 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

The following templates, layouts, and card were deleted from ​Salesforce Industries Communications, Media, and Energy Summer '17:

- cpq-product-addon (template and layout)
- cpq-product-addon-item (card)
- cpq-product-addon-item-same-section (template)
- cpq-product-addon-item-separate-section (template)

All layouts are listed on the Vlocity Cards tab. If you experience errors while importing Omnistudio Data Mappers associated with Vlocity cards while the OmniStudio Standard Runtime setting is turned on, the issue is likely because of naming conflicts. To resolve this issue, uniquely rename the DRs to ensure they don't conflict with any existing elements.

![Layouts & Cards list page showing many of the CPQ cards.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cardstab_cpqlayouts.jpg)

**Industries Cart with Product List and Product Line Items**

![Figure components are described in the subsequent list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cart_productlist_products.jpg)

1. cpq-base-grid layout and cpq-base-grid template
2. cpq-base-header-pricelist layout and cpq-base-header-pricelist template
3. cpq-base-header template and cpq-header layout
4. cpq-base-header layout, cpq-base-header-card template, and cpq-header card
5. cpq-product-list layout and cpq-product-list template
6. cpq-product-item card and cpq-product-item template
7. cpq-product-cart layout and cpq-product-cart template
8. cpq-product-cart-item template and cpq-product-cart-item card
9. cpq-total-bar layout, cpq-total-bar template, cpq-total-bar-card card, and cpq-total-card template

**Industries Cart with Configuration Panel**

![Figure components are described in the subsequent list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cart_products_configpanel.jpg)

1. cpq-product-cart-config layout and cpq-product-cart-config template
2. Click to look up a specific object, such as a service account or location.

**Industries Cart Basic View**

![Figure components are described in the subsequent list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cart_products_basic.jpg)

1. Click for product details. Opens the **Product Details** dialog box, which uses the cpq-product-details card, cpq-product-item-more layout, and cpq-product-item-details template.
2. Click to display or hide the **Products** or **Promotions** list.
3. Click for line item details for the root item. Opens the **Line Item Details** dialog box.
4. Click to open the configuration panel.
5. **Products** and **Promotions** lists, cpq-left-sidebar template and cpq-left-sidebar layout
6. Child line items in Industries Cart, cpq-product-cart-item-child layout, cpq-product-cart-item-child template, and cpq-product-cart-item-child card

**Industries Cart Promotion List and Tab**

![Figure components are described in the subsequent list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cart_promotionslist_promotions.jpg)

1. cpq-promotions-list layout and cpq-promotions-list template
2. cpq-cart-promotions and cpq-cart-promotions template
3. cpq-promotion-item template and cpq-promotion-item card
4. cpq-cart-promotions card

**Product Details Dialog Box**

![Figure components are described in the subsequent list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cpqcart_productdetailsdialogco.jpg)

1. cpq-product-item-more layout and cpq-product-item-more template
2. cpq-product-details card and cpq-product-item-details template

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Configure the card to determine which details are displayed.

**Line Item Details Dialog Box**

![Figure components are described in the subsequent list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_lineitemdetailsdialogco.jpg)

1. cpq-cart-item-detail layout and cpq-cart-item-details template
2. cpq-cart-item-detail card and cpq-product-cart-item template

**Cart Item Lookup Field Dialog Box**

![In the Cart Item Lookup Field window, under 'Please select a value from dropdown below', the value 'Alexander - New York City Residence' is selected. Under 'Please provide info below to create new instance', the Account Name field is blank. Below the Account Name field is a Create New button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cartitemlookupfield.jpg)

- cpq-cart-item-lookup layout and cpq-cart-item-lookup template
- cpq-product-filters layout and cpq-product-filters template

**Industries Cart with Filterable Attributes List**

![Figure components are described in the subsequent list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cpqcart_wholecart04_filter.jpg)

- cpq-product-filters layout and cpq-product-filters template

**Vlocity Assets Cards-Based Visualforce Page**

![Figure components are described in the subsequent list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/assets_compassetscards.jpg)

1. comp-assets-header
2. comp-assets-products
3. comp-assets-contract
4. comp-assets-product-item
5. comp-assets-product-item-child
6. comp-assets-product-children
7. comp-assets-base-grid
8. comp-assets-contract
9. comp-assets-header

- **[comp-assets-base-grid (template)](https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_base_grid__template_.htm&release=264.0.0&type=5)**  
    The comp-assets-base-grid template provides a space for the Assets and Review Cart cards-based Visualforce pages.
- **[comp-assets-contract (template)](https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_contract__template_.htm&release=264.0.0&type=5)**  
    The comp-assets-contract template provides the space for assets that are listed by contract on the cards-based Assets and Review Cart Visualforce pages.
- **[comp-assets-contract-layout](https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_contract_layout.htm&release=264.0.0&type=5)**  
    The comp-assets-contract layout provides the structure for assets that are listed by contract on the cards-based Assets and Review Cart Visualforce pages.
- **[comp-assets-contract-load (template)](https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_contract_load__template_.htm&release=264.0.0&type=5)**  
    The comp-assets-contract-load template groups assets by contract IDs.
- **[comp-assets-header (card)](https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_header__card_.htm&release=264.0.0&type=5)**  
    The comp-assets-header card, with the comp-assets-header-card template, renders the banner at the top of the cards-based Assets and Review Cart Visualforce pages.
- **[comp-assets-header (layout)](https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_header__layout_.htm&release=264.0.0&type=5)**  
    The comp-assets-header layout provides the structure for the top of the cards-based Assets and Review Cart Visualforce pages.
- **[comp-assets-header-card (template)](https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_header_card__template_.htm&release=264.0.0&type=5)**  
    The comp-assets-header-card template renders the top of the cards-based Assets and Review Cart Visualforce pages.
- **[comp-assets-info-panel (layout)](https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_info_panel__layout_.htm&release=264.0.0&type=5)**  
    The comp-assets-info-panel layout provides the structure for the info panel in the cards-based Assets and Review Cart Visualforce pages.
- **[comp-assets-info-panel (template)](https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_info_panel__template_.htm&release=264.0.0&type=5)**  
    The comp-assets-info-panel template renders the information panel in the cards-based Assets and Review Cart Visualforce pages.
- **[comp-assets-load (template)](https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_load__template_.htm&release=264.0.0&type=5)**  
    The comp-assets-load template renders the space for assets that are not grouped by contract in the cards-based Assets and Review Cart Visualforce pages.
- **[comp-assets-no-contract (card)](https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_no_contract__card_.htm&release=264.0.0&type=5)**  
    The comp-assets-no-contract card renders the date picker and other items in the header portion of the space that displays the assets on the cards-based Assets and Review Cart Visualforce pages, when the assets are not grouped by contract.
- **[comp-assets-no-contract-layout](https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_no_contract_layout.htm&release=264.0.0&type=5)**  
    The comp-assets-no-contract-layout provides structure for assets that aren't associated with contracts on the cards-based Assets and Review Cart Visualforce pages.
- **[comp-assets-base-grid (layout)](https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_base_grid__layout_.htm&release=264.0.0&type=5)**  
    The comp-assets-base-grid layout provides the underlying structure for the Assets and Review Cart cards-based Visualforce pages.
- **[comp-assets-product-children (template)](https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_product_children__template_.htm&release=264.0.0&type=5)**  
    The comp-assets-product-children template provides the space for each child product item on the cards-based Assets and Review Cart Visualforce pages.
- **[comp-assets-product-item (card)](https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_product_item__card_.htm&release=264.0.0&type=5)**  
    The comp-assets-product-item card renders the space for products listed by contracts on the cards-based Assets and Review Cart Visualforce pages.
- **[comp-assets-product-item (template)](https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_product_item__template_.htm&release=264.0.0&type=5)**  
    The comp-assets-product-item template provides the space for products listed by contracts on the cards-based Assets and Review Cart Visualforce pages.
- **[comp-assets-product-item-child (card)](https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_product_item_child__card_.htm&release=264.0.0&type=5)**  
    The comp-assets-product-item-child card renders each child product on the cards-based Assets and Review Cart Visualforce pages.
- **[comp-assets-product-item-child (template)](https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_product_item_child__template_.htm&release=264.0.0&type=5)**  
    The comp-assets-product-item-child template displays the details of the child element in an asset bundle in the cards-based Assets and Review Cart Visualforce pages.
- **[comp-assets-products (layout)](https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_products__layout_.htm&release=264.0.0&type=5)**  
    The comp-assets-products layout provides the structure for the space for assets that are in the cards-based Assets and Review Cart Visualforce pages.
- **[comp-assets-products (template)](https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_products__template_.htm&release=264.0.0&type=5)**  
    The comp-assets-products template renders the product assets.
- **[comp-assets-promotions (layout)](https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_promotions__layout_.htm&release=264.0.0&type=5)**  
    The comp-assets-promotions layout provides the structure for the **Promotions** tab on the cards-based Assets and Review Cart Visualforce pages.
- **[comp-assets-promotions (template)](https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_promotions__template_.htm&release=264.0.0&type=5)**  
    The comp-assets-promotions template provides the space for the **Promotions** tab on the cards-based Assets and Review Cart Visualforce pages.
- **[comp-assets-promotions-card](https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_promotions_card.htm&release=264.0.0&type=5)**  
    The comp-assets-promotions-card Renders the products on the **Promotions** tab on the cards-based Assets and Review Cart Visualforce pages.
- **[comp-cart-review (layout)](https://help.salesforce.com/s/articleView?id=ind.comms_comp_cart_review__layout_.htm&release=264.0.0&type=5)**  
    The comp-cart-review layout provides the structure for the main panel of the Review Cart Visualforce page.
- **[comp-cart-review (template)](https://help.salesforce.com/s/articleView?id=ind.comms_comp_cart_review__template_.htm&release=264.0.0&type=5)**  
    The comp-cart-review template provides the space for the main panel of the Review Cart Visualforce page.
- **[comp-assets-no-contract (template)](https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_no_contract__template_.htm&release=264.0.0&type=5)**  
    The comp-assets-no-contract template provides space for assets that are not associated with contracts on the cards-based Assets and Review Cart Visualforce pages.
- **[comp-cart-review-base-grid (layout)](https://help.salesforce.com/s/articleView?id=ind.comms_comp_cart_review_base_grid__layout_.htm&release=264.0.0&type=5)**  
    The comp-cart-review-base-grid layout provides the structure for the Review Cart Visualforce page.
- **[comp-cart-review-base-grid (template)](https://help.salesforce.com/s/articleView?id=ind.comms_comp_cart_review_base_grid__template_.htm&release=264.0.0&type=5)**  
    The comp-cart-review-base-grid template provides the space for the Review Cart Visualforce page.
- **[cpq-base-grid (layout)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_base_grid__layout_.htm&release=264.0.0&type=5)**  
    The cpq-base-grid layout provides the underlying structure for the CPQ interface. The template provides a three-column interface with the header bar at the top of the page and a total bar at the bottom of the page.
- **[cpq-base-grid (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_base_grid__template_.htm&release=264.0.0&type=5)**  
    The cpq-base-grid template provides a three-column cart interface with the header bar at the top of the page and the total bar at the bottom of the page.
- **[cpq-base-header (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_base_header__template_.htm&release=264.0.0&type=5)**  
    The cpq-base-header template provides the structure of the cart header.
- **[cpq-base-header-card (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_base_header_card__template_.htm&release=264.0.0&type=5)**  
    The cpq-base-header-card template provides the structure for the cart header.
- **[cpq-base-header-payment-choice (layout)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_base_header_payment_choice__layout_.htm&release=264.0.0&type=5)**  
    The cpq-base-header-payment-choice layout calls the getListsOfValues API to provide the user payment choices in Industries Cart.
- **[cpq-base-header-pricelist (layout)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_base_header_pricelist__layout_.htm&release=264.0.0&type=5)**  
    The cpq-base-header-pricelist layout renders the picklist that displays the price lists in the upper left corner of Industries Cart.
- **[cpq-base-header-pricelist (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_base_header_pricelist__template_.htm&release=264.0.0&type=5)**  
    The cpq-base-header-pricelist template calls `changePricelist` to assign the price list the agent selects.
- **[cpq-base-theme-variables (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_base_theme_variables__template_.htm&release=264.0.0&type=5)**  
    The cpq-base-theme variables template contains CSS variables that are used in other templates.
- **[cpq-base-variables (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_base_variables__template_.htm&release=264.0.0&type=5)**  
    The cpq-base-variables template contains CSS variables used in other templates and themes.
- **[cpq-card-blank (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_card_blank__template_.htm&release=264.0.0&type=5)**  
    The cpq-card-blank template is an empty template. You can use cpq-card-blank to create a custom view in the cpq-product-cart-item card state.
- **[cpq-card-mixin (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_card_mixin__template_.htm&release=264.0.0&type=5)**  
    The cpq-card-mixin template displays the bundle hierarchy in Industries Cart.
- **[cpq-cart-item-detail (card)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_cart_item_detail__card_.htm&release=264.0.0&type=5)**  
    The cpq-cart-item-detail card renders the information in the **Line Item Details** dialog box. Each card contains the information for one product, or line item, in the cart. Use the line item details to modify the attributes of any item inline.
- **[cpq-cart-item-detail (layout)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_cart_item_detail__layout_.htm&release=264.0.0&type=5)**  
    The cpq-cart-item detail layout provides the interface for the **Line Item Details** dialog box.
- **[comp-assets-contract (card)](https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_contract__card_.htm&release=264.0.0&type=5)**  
    The comp-assets-contract card renders the date picker and other items in the header portion of the space that displays the assets on the cards-based Assets and Review Cart Visualforce pages, when the assets are grouped by contract.
- **[cpq-cart-item-details (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_cart_item_details__template_.htm&release=264.0.0&type=5)**  
    The cpq-cart-items-details template provides the structure for the cards in the **Line Items Details** dialog box.
- **[cpq-cart-item-lookup (layout)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_cart_item_lookup__layout_.htm&release=264.0.0&type=5)**  
    The cpq-cart-item-lookup layout renders the Cart Item Lookup Field dialog box.
- **[cpq-cart-item-lookup (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_cart_item_lookup__template_.htm&release=264.0.0&type=5)**  
    The cpq-cart-item-lookup template provides the structure and user interface elements for the **Cart Item Lookup Field** dialog box.
- **[cpq-cart-promotions (card)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_cart_promotions__card_.htm&release=264.0.0&type=5)**  
    The cpq-cart-promotions card renders each individual applied promotion in the cart.
- **[cpq-cart-promotions (layout)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_cart_promotions__layout_.htm&release=264.0.0&type=5)**  
    The cpq-cart-promotions layout renders the list of applied promotions in the cart.
- **[cpq-cart-promotions (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_cart_promotions__template_.htm&release=264.0.0&type=5)**  
    The cpq-cart-promotions template retrieves the list of applied promotions in the cart.
- **[cpq-config-attr-custom-action-template1 and cpq-config-attr-custom-action-template2](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_config_attr_custom_action_template1_and_cpq_config_attr_custom_action_template2.htm&release=264.0.0&type=5)**  
    The cpq-config-attr-custom-action-template1 and cpq-config-attr-custom-action-template 2 templates support custom actions in the Industries Cart information panel. Specifically, these templates add a lookup field for a phone number.
- **[cpq-header (card)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_header__card_.htm&release=264.0.0&type=5)**  
    The cpq-header-card displays the content of the cart header. This card has three states.
- **[cpq-header (layout)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_header__layout_.htm&release=264.0.0&type=5)**  
    The cpq-header layout provides the header for the cart.
- **[cpq-base-header-payment-choice (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_base_header_payment_choice__template_.htm&release=264.0.0&type=5)**  
    The cpq-base-header-payment-choice template renders the **Payment Choice** drop-down list in Industries Cart.
- **[cpq-input-custom-template-sample](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_input_custom_template_sample.htm&release=264.0.0&type=5)**  
    The cpq-input-custom-template-sample template is an example of a custom template for a field.
- **[cpq-left-sidebar (layout)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_left_sidebar__layout_.htm&release=264.0.0&type=5)**  
    The cpq-left-sidebar layout displays the Products list and Promotions list in Industries Cart.
- **[cpq-left-sidebar (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_left_sidebar__template_.htm&release=264.0.0&type=5)**  
    The cpq-left-sidebar template is a wrapper for the cpq-product-list and cpq-promotions-list cards and layouts.
- **[cpq-product-addon (layout)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_addon__layout_.htm&release=264.0.0&type=5)**  
    The cpq-product-addon layout provides the information necessary when a product includes additional items.
- **[cpq-product-addon-item (card)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_addon_item__card_.htm&release=264.0.0&type=5)**  
    The cpq-product-addon-item displays the information necessary when a product includes additional items, including the line items, child products, promotions, and grouping items.
- **[cpq-product-addon-item-separate-section (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_addon_item_separate_section__template_.htm&release=264.0.0&type=5)**  
    The cpq-product-addon-item-separate-section template provides the structure for the line items in a cart when some products include additional items.
- **[cpq-product-cart (layout)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart__layout_.htm&release=264.0.0&type=5)**  
    The cpq-product-cart layout renders the cart, including any relevant error messages.
- **[cpq-product-cart (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart__template_.htm&release=264.0.0&type=5)**  
    The cpq-product-cart template provides the structure for the cart.
- **[cpq-product-cart-config (layout)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_config__layout_.htm&release=264.0.0&type=5)**  
    The cpq-product-cart-config layout renders the configuration panel in the cart, including only the close and **Save** buttons.
- **[cpq-product-cart-config (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_config__template_.htm&release=264.0.0&type=5)**  
    The cpq-product-cart-config template provides the structure for the configuration panel in the cart.
- **[cpq-product-cart-item (card)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item__card_.htm&release=264.0.0&type=5)**  
    The cpq-product-cart-item card displays each line item in a cart.
- **[cpq-product-cart-item (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item__template_.htm&release=264.0.0&type=5)**  
    The cpq-product-cart-item template provides the structure for the **Line Item Details** dialog box.
- **[cpq-product-cart-item-cell-detail (flyout)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item_cell_detail__flyout_.htm&release=264.0.0&type=5)**  
    The cpq-product-cart-item-cell-detail flyout displays the **Price Details** dialog box.
- **[cpq-product-cart-item-cell-detail (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item_cell_detail__template_.htm&release=264.0.0&type=5)**  
    The cpq-product-cart-item-cell-detail template provides the structure for the **Price Details** dialog box.
- **[cpq-product-cart-item-cell-payment-choice (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item_cell_payment_choice__template_.htm&release=264.0.0&type=5)**  
    The cpq-product-cart-item-cell-payment-choice template renders the **Payment Choice** drop-down list for a single line item in Industries Cart.
- **[cpq-product-cart-item-cell-pricing (flyout)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item_cell_pricing__flyout_.htm&release=264.0.0&type=5)**  
    The cpq-product-cart-item-cell-pricing flyout displays the **Apply Adjustment** dialog box.
- **[cpq-product-cart-item-cell-pricing (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item_cell_pricing__template_.htm&release=264.0.0&type=5)**  
    The cpq-product-cart-item-cell-pricing template provides the structure for the **Apply Adjustment** dialog box.
- **[cpq-product-cart-item-child (card)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item_child__card_.htm&release=264.0.0&type=5)**  
    The cpq-product-cart-item-child card displays each child-level product line item in Industries Cart.
- **[cpq-product-cart-item-child (layout)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item_child__layout_.htm&release=264.0.0&type=5)**  
    The cpq-product-cart-item-child layout displays child-level product information in Industries Cart.
- **[cpq-product-cart-item-child (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_cart_item_child__template_.htm&release=264.0.0&type=5)**  
    The cpq-product-cart-item-child template provides the structure for the child-level product information in the cart.
- **[cpq-product-config-custom-action (layout)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_config_custom_action__layout_.htm&release=264.0.0&type=5)**  
    The cpq-product-config-custom-action layout can render custom actions in the CPQ user interface. You can use the cpq-product-config-custom-action layout when you must customize the default look and feel of a field, or when you must add your own custom implementation. You can also use this layout when an attribute requires an external data source to populate it. For example, for a telephone reservation, you can call out to an external system.
- **[cpq-product-config-custom-action (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_config_custom_action__template_.htm&release=264.0.0&type=5)**  
    The cpq-product-config-custom-action template is associated with the cpq-product-config-custom-action layout. It provides a very basic structure on which you can base custom actions.
- **[cpq-product-details (card)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_details__card_.htm&release=264.0.0&type=5)**  
    The cpq-product-details card displays the details for one product in the **Product Details** dialog box.
- **[cpq-product-filters (layout)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_filters__layout_.htm&release=264.0.0&type=5)**  
    The cpq-product-filters layout renders the filterable attributes list panel, including the **Reset** and **Apply** buttons.
- **[cpq-product-filters (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_filters__template_.htm&release=264.0.0&type=5)**  
    The cpq-product-filters template provides the structure for the filterable attributes list panel, including the **Reset** and **Apply** buttons.
- **[cpq-product-item (card)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_item__card_.htm&release=264.0.0&type=5)**  
    The cpq-product-item card displays each product in the product list the cart.
- **[cpq-product-item (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_item__template_.htm&release=264.0.0&type=5)**  
    The cpq-product-item template provides the structure for each product in the product list in the cart.
- **[cpq-product-item-details (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_item_details__template_.htm&release=264.0.0&type=5)**  
    The cpq-product-item-details template provides the structure for each product in the **Product Details** dialog box.
- **[cpq-product-item-more (layout)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_item_more__layout_.htm&release=264.0.0&type=5)**  
    The cpq-product-item-more layout renders the **Product Details** dialog box.
- **[cpq-product-item-more (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_item_more__template_.htm&release=264.0.0&type=5)**  
    The cpq-product-item-more template provides the base structure for the **Product Details** dialog box.
- **[cpq-product-list (layout)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_list__layout_.htm&release=264.0.0&type=5)**  
    The cpq-product-list layout renders the product list in the cart.
- **[cpq-product-list (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_list__template_.htm&release=264.0.0&type=5)**  
    The cpq-product-list template provides the structure for the product list in the cart.
- **[cpq-promotion-item (card)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_promotion_item__card_.htm&release=264.0.0&type=5)**  
    The cpq-promotion-item card renders each individual promotion line item in Industries Cart.
- **[cpq-promotion-item (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_promotion_item__template_.htm&release=264.0.0&type=5)**  
    The cpq-promotion-item template provides the structure for an individual promotion line item in Industries Cart.
- **[cpq-promotions-list (layout)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_promotions_list__layout_.htm&release=264.0.0&type=5)**  
    The cpq-promotions-list layout renders the Promotions list in Industries Cart.
- **[cpq-promotions-list (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_promotions_list__template_.htm&release=264.0.0&type=5)**  
    The cpq-promotions-list template provides the structure for the Promotions list in Industries Cart.
- **[cpq-slds-prompt (layout)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_slds_prompt__layout_.htm&release=264.0.0&type=5)**  
    The cpq-slds-prompt layout contains the cpq-slds-prompt template, which can be customized to create prompts in Industries Cart.
- **[cpq-slds-prompt (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_slds_prompt__template_.htm&release=264.0.0&type=5)**  
    The cpq-slds-prompt template enables you to customize prompts in Industries Cart.
- **[cpq-theme-variables (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_theme_variables__template_.htm&release=264.0.0&type=5)**  
    The cpq-theme-variables template contains variables used in other templates.
- **[cpq-total-bar (layout)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_total_bar__layout_.htm&release=264.0.0&type=5)**  
    The cpq-total-bar layout renders the total bar in the cart.
- **[cpq-total-bar (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_total_bar__template_.htm&release=264.0.0&type=5)**  
    The cpq-total-bar template provides the structure for the total bar in the cart.
- **[cpq-total-bar-card](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_total_bar_card.htm&release=264.0.0&type=5)**  
    The cpq-total-bar-card card renders the total bar in the cart.
- **[cpq-total-card (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_total_card__template_.htm&release=264.0.0&type=5)**  
    The cpq-total-card template provides the text and buttons, as well as their styling, for the total bar in the cart.