---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7247f041bc9d725519752d0b3256793405c1bb77a550a507a88a1348d0b2805
title: Add Inline Deep Links
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_deep_links_inline.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_deep_links_inline.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59471cbde3f516e0ab57fdfd9e9b138c58e42962a0efccbdd66a259e1a4ac612
description: Use inline deep links in Point of Sale to render content inside the current screen. This capability keeps users engaged by providing relevant information without navigating away from their current task. Enhance user experience and streamline workflows by embedding content directly within the interface. Boost productivity and provide seamless access to essential resources.
products:
  - Commerce
release: "264"
---
# Add Inline Deep Links

Use inline deep links in Point of Sale to render content inside the current screen. This capability keeps users engaged by providing relevant information without navigating away from their current task. Enhance user experience and streamline workflows by embedding content directly within the interface. Boost productivity and provide seamless access to essential resources.

To create an inline deep link, inside the Layout Editor:

1. Select a cell.
2. Expand Cell Content.
3. Click **Inline Deeplink**.
4. Select a Deeplink Type from the left-side menu.![A screenshot shows the deep link options.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_deep_links_inline.png)
5. Configure the deep link and click SET DEEPLINK.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24483e84">Deep Link</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24483e87">Option </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24483e90">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Deep Link" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d24483e84 ">Account</td>

            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e87 ">Order History</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e90 ">Displays the order history to logged-in users (native checkout required).</td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e87 ">Payment Information</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e90 ">Displays the saved payment details to logged-in users. It also allows the user to
              enter a new payment card details (native checkout required).</td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e87 ">Saved Carts</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e90 ">Displays the saved carts of logged-in users. </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e87 ">
              <p style="margin-bottom:0;">Wishlist</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e90 ">Displays the wishlist to a logged-in user (native checkout required).</td>

          </tr>
          <tr class="">
            <td data-label="Deep Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e84 ">Clienteling</td>

            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e87 ">Cart Products</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e90 ">Displays the cart products of logged-in users.</td>

          </tr>
          <tr class="">
            <td data-label="Deep Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e84 ">Contact Us</td>

            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e87 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e90 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Deep Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e84 ">Layout</td>

            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e87 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e90 ">Displays another layout inside of the current layout.</td>

          </tr>
          <tr class="">
            <td data-label="Deep Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e84 ">Loyalty</td>

            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e87 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e90 ">
              <p>Configure the display style of the inline loyalty deep link:</p>
              <ul>
                <li>Loyalty Barcode: displays barcode to be scanned in store.</li>

                <li>Linear Points Graph: displays the number of points earned in a linear display
                  style.</li>

                <li>Circular Points Graph: displays the number of points earned in a circular display
                  style.</li>

                <li>Loyalty Rewards List Mode: displays rewards earned.</li>

                <li>Profile View: displays loyalty profile details.</li>

                <li>Activity View: displays account activity.</li>

                <li>Cash History View</li>

                <li>Rewards History View</li>

                <li>Redeem Rewards View</li>

                <li>Credits</li>

                <li>None</li>

              </ul>
              <p>Supported Contexts: Hamburger Menu, Layouts, Tab, Inline Deeplink, Split Cell Inline
                Deeplink.</p>
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Allowed in split cells.</div>
                  </div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Deep Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e84 ">My Bundles</td>

            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e87 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e90 ">
              <p style="margin-bottom:0;">Displays bundles created by brand stylist (integration required).</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Deep Link" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d24483e84 ">Products</td>

            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e87 ">Bundles</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e90 ">Refer to the <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_deep_links_product_bundle.htm&amp;release=264.0.0&amp;type=5" title="Point of Sale product bundles are packages of related products or services offered together at a discounted price. This can encourage customers to buy more, providing convenience and value. Product bundles can be ingested as a feed or authored in the CMS.">Configure Product Bundle Deep Links</a>
              article.</td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e87 ">Multiple Products</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e90 ">
              <p style="margin-bottom:0;">Displays the specific products in a horizontally scrollable row. Clicking on the product
                takes the user to the PDP.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e87 ">Product Search</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e90 ">
              <p>Performs a product search and shows the search results in a horizontally scrollable
                row.</p>
              <p style="margin-bottom:0;">For detailed documentation on product search deep link configuration, please refer to the
                <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_deep_links_product_search.htm&amp;release=264.0.0&amp;type=5" title="The Point of Sale product search deep link lets users initiate a product search from multiple access points. Users can launch product searches from a layout, a tab, the hamburger menu, a notification, or even an Instagram post. With a configurable search, users can quickly find the products they need, enhancing their shopping experience.">Product Search Deep Link</a> article.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Deep Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e84 ">Quiz Answers</td>

            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e87 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e90 ">
              <p>Displays the user's answer to a quiz question after taking the quiz.</p>
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Allowed in split cells.</div>
                  </div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Deep Link" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d24483e84 ">Store Associate</td>

            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e87 ">Client Notes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e90 ">Displays a list of notes that store associates created for the current client</td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e87 ">My Closet Products</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d24483e90 ">Displays a carousel of products for customer closet.</td>

          </tr>
        </tbody>
      </table>