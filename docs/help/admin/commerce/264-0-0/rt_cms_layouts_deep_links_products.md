---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b42f2c83f535c721e611bdf72f0043d0a3e911da9268f7c07e551e09b94a8a87
title: Products Deep Links
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_deep_links_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_deep_links_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dace7a375101a90205a3b11cfb00720fab2210fa9593e8e1ae05dd37470739fd
description: Explore a detailed list of Point of Sale products deep links, each with a clear description and supported context. Links include features for search, browse, purchase, and scan barcodes. Use these links to help users quickly navigate to specific features and functionality, enhancing their experience and streamlining retail operations.
products:
  - Commerce
release: "264"
---
# Products Deep Links

Explore a detailed list of Point of Sale products deep links, each with a clear description and supported context. Links include features for search, browse, purchase, and scan barcodes. Use these links to help users quickly navigate to specific features and functionality, enhancing their experience and streamlining retail operations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52792e36">Deep Link</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52792e39">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52792e42">Supported Context</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Deep Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d52792e36 ">Blank Search</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52792e39 ">Displays an empty product search screen</td>

          <td data-label="Supported Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d52792e42 ">Hamburger Menu, Notification, Layouts, Tab</td>

        </tr>
        <tr class="">
          <td data-label="Deep Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d52792e36 ">Bundles</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52792e39 ">For more details, please refer to <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_deep_links_product_bundle.htm&amp;release=264.0.0&amp;type=5" title="Point of Sale product bundles are packages of related products or services offered together at a discounted price. This can encourage customers to buy more, providing convenience and value. Product bundles can be ingested as a feed or authored in the CMS.">Product Bundles</a>.</td>

          <td data-label="Supported Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d52792e42 ">Layouts, Hamburger Menu, Instagram, Notification, Inline
            Deeplink</td>

        </tr>
        <tr class="">
          <td data-label="Deep Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d52792e36 ">Category Browse</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52792e39 ">
            <p>Brings the user to the category browse page. It will show all the
              categories when no category is selected. The hero image is optional and
              appears above the categories. </p>
            <p>This deep link has three options:</p>
            <ul>
              <li><strong>Hero image</strong>: Shows the hero image on the category
                page.</li>

              <li><strong>Categories Selection</strong>: Selects one or more categories to
                be rendered on the app.</li>

              <li><strong>Manually Enter Category</strong>: If a category is expected to
                become available in an upcoming feed, then it is possible to
                point to that category ahead of time. The string value entered
                has to exactly match the feed. Be sure to use a text editor when
                creating or manipulating this string value.</li>

            </ul>
            <p style="margin-bottom:0;">For more details, refer to <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_deep_links_category_browse.htm&amp;release=264.0.0&amp;type=5" title="Automate your category navigation with Point of Sale's category browse feature. Set your preferred UI in the CMS, and let the system dynamically generate and update category pages based on your feed structure, saving you time and effort.">Category Browse Deep Link</a>.</p>
          </td>

          <td data-label="Supported Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d52792e42 ">Hamburger Menu, Layouts, Tab</td>

        </tr>
        <tr class="">
          <td data-label="Deep Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d52792e36 ">Gift Card</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52792e39 ">
            <p>Manages the gift card actions: </p>
            <ul>
              <li>Purchase a Gift Card</li>

              <li>Add to a gift card</li>

              <li>Cash out a gift card</li>

              <li>Check gift card balance</li>

            </ul>
            <div>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> For app builds below 9.9.1, this deep link is only functional
                    on Cart Options layouts. For app builds 9.9.1 or greater, this
                    deep link is accessible in all layouts and the hamburger
                    menu.</div>
                </div>
              </div>
            </div>
          </td>

          <td data-label="Supported Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d52792e42 ">Cart Options Layouts, Layouts, Hamburger Menu</td>

        </tr>
        <tr class="">
          <td data-label="Deep Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d52792e36 ">Multiple Products</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52792e39 ">
            <p>Launches the PLP screen and displays the selected products.
            </p>
            <p>Supported Options:Get a product with variant group ID: It is
              possible for the products to become unavailable or out of stock,
              using a variant group ID means the deep link still works as long as
              the product belongs to variant group ID exists.</p>
            <p>Apply backend filters: Use the backend filters from the default
              search config when fetching the search result.</p>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Products that become unavailable after the creation of the deep
                  link will not be shown (e.g., after a new product feed has been
                  ingested).</div>
              </div>
            </div>
          </td>

          <td data-label="Supported Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d52792e42 ">Layouts, Hamburger Menu, Instagram, Notification, Inline
            Deeplink</td>

        </tr>
        <tr class="">
          <td data-label="Deep Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d52792e36 ">Product History</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52792e39 ">Displays the product history page</td>

          <td data-label="Supported Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d52792e42 ">Hamburger Menu, Layouts, Tab</td>

        </tr>
        <tr class="">
          <td data-label="Deep Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d52792e36 ">Product Search</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52792e39 ">
            <p>Launches a configurable product search from a layout, the hamburger
              menu, a notification, a tab, or an Instagram post. </p>
            <p style="margin-bottom:0;">For more details,
              refer to <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_deep_links_product_search.htm&amp;release=264.0.0&amp;type=5" title="The Point of Sale product search deep link lets users initiate a product search from multiple access points. Users can launch product searches from a layout, a tab, the hamburger menu, a notification, or even an Instagram post. With a configurable search, users can quickly find the products they need, enhancing their shopping experience.">Product Search Deep
                Link</a>.</p>
          </td>

          <td data-label="Supported Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d52792e42 ">Layouts, Hamburger Menu, Instagram, Notification, Tab, Inline
            Deeplink</td>

        </tr>
        <tr class="">
          <td data-label="Deep Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d52792e36 ">Purchase a Reward Card</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52792e39 ">Purchases a Reward Card</td>

          <td data-label="Supported Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d52792e42 ">Hamburger Menu, Layouts</td>

        </tr>
        <tr class="">
          <td data-label="Deep Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d52792e36 ">Scan Barcode</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52792e39 ">
            <p>Launches the barcode scanner. </p>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> In order to have this deep link
                  on the search page, <strong class="uicontrol">HasBarcodeScan</strong> must be on
                  in the app config.</div>
              </div>
            </div>
          </td>

          <td data-label="Supported Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d52792e42 ">Hamburger Menu, Layouts, Tab</td>

        </tr>
        <tr class="">
          <td data-label="Deep Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d52792e36 ">Scan Clearance Product</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52792e39 ">Launches the barcode scanner popup to scan clearance items</td>

          <td data-label="Supported Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d52792e42 ">Hamburger Menu, Layouts, Tab</td>

        </tr>
        <tr class="">
          <td data-label="Deep Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d52792e36 ">Single Product</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52792e39 ">Launches an app screen with the selected product</td>

          <td data-label="Supported Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d52792e42 ">Layouts, Hamburger Menu, Instagram, Notification</td>

        </tr>
      </tbody>
    </table>