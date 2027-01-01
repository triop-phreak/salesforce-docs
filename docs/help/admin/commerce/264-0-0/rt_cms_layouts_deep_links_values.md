---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 301c6b9953df72a8e7ebac8ae9c16b572f22d3c036773160b58de2c4bc6e01ed
title: Deep Link Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_deep_links_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_deep_links_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5f4a2be4210e75243fdf149ebb2b998284037d885770562b208600e47830963
description: Get details of the deep link values for various destinations in the Point of Sale app. Each URI ensures users can navigate directly to key destinations, streamlining their workflow and enhancing productivity. In each, you need the URI provided by Salesforce.
products:
  - Commerce
release: "264"
---
# Deep Link Values

Get details of the deep link values for various destinations in the Point of Sale app. Each URI ensures users can navigate directly to key destinations, streamlining their workflow and enhancing productivity. In each, you need the URI provided by Salesforce.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31030e34">Destination</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31030e37">URL Value</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Destination" class="slds-cell-wrap" style="vertical-align:top;" headers="d31030e34 ">Open homepage</td>

          <td data-label="URL Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d31030e37 ">Value (IOS): <code>[URI]://</code></td>

        </tr>
        <tr class="">
          <td data-label="Destination" class="slds-cell-wrap" style="vertical-align:top;" headers="d31030e34 ">Open a product</td>

          <td data-label="URL Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d31030e37 ">
            <p>Value: <code>[URI]://product/[Product ID] </code></p>
            <div>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-tip"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_tip.png" alt="Tip"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Tip</span> Product IDs are listed in the List Products page in the Mobile
                    Workbench.</div>
                </div>
              </div>
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Destination" class="slds-cell-wrap" style="vertical-align:top;" headers="d31030e34 ">Open products</td>

          <td data-label="URL Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d31030e37 ">Value: <code>[URI]://products/[Product ID1],[Product ID2]</code></td>

        </tr>
        <tr class="">
          <td data-label="Destination" class="slds-cell-wrap" style="vertical-align:top;" headers="d31030e34 ">Open product search</td>

          <td data-label="URL Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d31030e37 ">
            <p>Value:<code> [URI]://search?productQuery=[Query
        String]&amp;showControls=[true/false]&amp;sort=[Sort
        Order]&amp;listStyle=[grid/list]&amp;preselectedVariantOptions=Color&amp;filter=MerchantCategoryComponents%3A[Category]</code>
            </p>
            <p>Example:
              <code>com.shopnow.mobile://search?productQuery=*&amp;showControls=true&amp;sort=&amp;listStyle=grid&amp;preselectedVariantOptions=Color&amp;filter=MerchantCategoryComponents%3AFirst%20Ascent%20%3E%20Gear</code>
            </p>
            <p>Query String: This is a search criteria as would be entered in the search box within the
              app. The string must be URL encoded. To not apply a search query enter
              <code>*</code>.
            </p>
            <p>Sort Order: The sort order for the search result items. Possible values are blank (which
              sorts by relevance), <code>SALES_PRICE_ASC</code>, or
              <code>SALES_PRICE_DESC</code>.
            </p>
            <p style="margin-bottom:0;">Category: This is the category filter to apply to the search results. Subcategories should
              be entered as Category &gt; Sub Category. This string must be URL encoded.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Destination" class="slds-cell-wrap" style="vertical-align:top;" headers="d31030e34 ">Open a layout page</td>

          <td data-label="URL Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d31030e37 ">
            <p>Value: <code>[URI]://layout/[Layout ID]?title=Shoes </code></p>
            <p>Title: The title of
              the layout page. This will be displayed in the center of the top nav.</p>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-tip"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_tip.png" alt="Tip"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Tip</span> Layout ID can be found in your browser address bar when viewing a layout in
                  the Mobile Workbench.</div>
              </div>
            </div>
            <p style="margin-bottom:0;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_deep_links_values_layout_id.png" alt="Layout ID highlighted in the URL of a Mobile Workbench Page."></span></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Destination" class="slds-cell-wrap" style="vertical-align:top;" headers="d31030e34 ">Open an Instagram page</td>

          <td data-label="URL Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d31030e37 ">Value: <code>[URI]://instagram</code></td>

        </tr>
      </tbody>
    </table>