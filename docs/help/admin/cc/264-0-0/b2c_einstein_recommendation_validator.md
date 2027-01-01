---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3de7052ea373972f4704321c8e27cd0bc41a0d89eec359462d3814bf711d1e8d
title: B2C Commerce Einstein Recommendation Validator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_einstein_recommendation_validator.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_recommendation_validator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 760b5155e356a89765f0c7924d3a05881af5a6b844206905f821edb921b6c956
description: The Einstein Recommendation Validator is a Chrome extension that validates B2C Commerce Einstein recommendations for SiteGenesis and Storefront Reference Architecture (SFRA) storefronts. It doesn't validate recommendations for PWA Kit or Storefront Next storefronts.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# B2C Commerce Einstein Recommendation Validator

The Einstein Recommendation Validator is a Chrome extension that validates B2C Commerce Einstein recommendations for SiteGenesis and Storefront Reference Architecture (SFRA) storefronts. It doesn't validate recommendations for PWA Kit or Storefront Next storefronts.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

The Recommendation Validator runs in Google Chrome while you browse a SiteGenesis or SFRA storefront that uses B2C Commerce Einstein. It validates B2C Commerce Einstein recommendations on your storefront.

## Install the Recommendation Validator

Install the Recommendation Validator Chrome extension to check your B2C Commerce Einstein integration on a SiteGenesis or SFRA storefront.

This extension is available only for Google Chrome.

1. In your Chrome browser, go to the Chrome Web Store.
2. Search for the B2C Commerce Recommendation Validator extension.
    
    The extension appears in the Extensions list view in Chrome.
3. Click **Add to Chrome**.
    
    Chrome adds the extension.
4. To confirm the installation, click **Add extension**.
    
    The extension icon appears to the right of the address bar.

After the extension is installed, use it to check your storefront. For more information, see [Use the Recommendation Validator](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_recommendation_validator.htm&release=264.0.0&type=5 "Use the B2C Commerce Einstein Recommendation Validator to check which events it recognizes as you browse a SiteGenesis or SFRA storefront. The extension doesn't validate recommendations on PWA Kit or Storefront Next storefronts.").

## Use the Recommendation Validator

Use the B2C Commerce Einstein Recommendation Validator to check which events it recognizes as you browse a SiteGenesis or SFRA storefront. The extension doesn't validate recommendations on PWA Kit or Storefront Next storefronts.

When the Recommendation Validator recognizes a B2C Commerce Einstein event, a numbered footnote appears on the Chrome extension icon. The number increases with each event it recognizes.

1. To trigger events, browse the storefront pages that you want to check.
    
    For the events that each page triggers, see [Expected Events](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_recommendation_validator.htm&release=264.0.0&type=5 "Use this list to check which events the B2C Commerce Einstein Recommendation Validator reports as you browse a SiteGenesis or SFRA storefront, and to confirm that anchors are populated. This list doesn't apply to PWA Kit or Storefront Next storefronts.").
2. To see the status of triggered activities, click the **Validator** icon when numbered footnotes appear.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note If you turn on recommendations or email personalization, those tabs populate with related information.
3. Review any recognized events.

To learn what each event means, see [Expected Events](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_recommendation_validator.htm&release=264.0.0&type=5 "Use this list to check which events the B2C Commerce Einstein Recommendation Validator reports as you browse a SiteGenesis or SFRA storefront, and to confirm that anchors are populated. This list doesn't apply to PWA Kit or Storefront Next storefronts."). If an event is missing or wrong, see [Common Errors](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_recommendation_validator.htm&release=264.0.0&type=5 "Find common B2C Commerce Einstein Recommendation Validator errors on a SiteGenesis or Storefront Reference Architecture (SFRA) storefront, and how to fix them. These repairs don't apply to PWA Kit or Storefront Next storefronts.").

## Expected Events

Use this list to check which events the B2C Commerce Einstein Recommendation Validator reports as you browse a SiteGenesis or SFRA storefront, and to confirm that anchors are populated. This list doesn't apply to PWA Kit or Storefront Next storefronts.

### Events and When They Occur in B2C Commerce Einstein

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note If you use Einstein with Page Designer, make sure that your code is up to date. See this [GitHub Repository](https://github.com/SalesforceCommerceCloud/storefront-reference-architecture/pull/1139/files).

Tip: Visit [Salesforce B2C Commerce GitHub Repositories and Access](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-github-repo-access.html) for information about how to get access to the B2C Commerce repositories.

This table shows B2C Commerce Einstein events and when they typically occur.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:16.1%">
              <col style="width:83.89999999999999%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57461e258">Event</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57461e261">When the event is expected to occur</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e258 ">viewProduct</td>

                <td data-label="When the event is expected to occur" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e261 ">
                  <p>A shopper accesses a product detail page. This event supports recently
                    viewed recommenders and recommenders that use the real-time personalization
                    strategy.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Add the <code>isactivedatahead</code> tag
                        to the head tag.</div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e258 ">viewReco</td>

                <td data-label="When the event is expected to occur" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e261 ">A shopper views a page containing a recommendation.</td>

              </tr>
              <tr class="">
                <td data-label="Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e258 ">clickReco</td>

                <td data-label="When the event is expected to occur" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e261 ">A shopper clicks a recommendation.</td>

              </tr>
              <tr class="">
                <td data-label="Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e258 ">addToCart</td>

                <td data-label="When the event is expected to occur" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e261 ">A shopper adds a product to a cart.</td>

              </tr>
              <tr class="">
                <td data-label="Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e258 ">finishCheckout</td>

                <td data-label="When the event is expected to occur" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e261 ">A shopper places an order.</td>

              </tr>
              <tr class="">
                <td data-label="Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e258 ">viewCategory</td>

                <td data-label="When the event is expected to occur" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e261 ">A shopper views a category grid page.</td>

              </tr>
              <tr class="">
                <td data-label="Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e258 ">viewSearch</td>

                <td data-label="When the event is expected to occur" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e261 ">A shopper views the search results page with results.</td>

              </tr>
              <tr class="">
                <td data-label="Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e258 ">clickCategory</td>

                <td data-label="When the event is expected to occur" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e261 ">A shopper clicks through from a category grid page to a product detail
                  page.</td>

              </tr>
              <tr class="">
                <td data-label="Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e258 ">clickSearch</td>

                <td data-label="When the event is expected to occur" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e261 ">A shopper clicks through from a search results page to a product detail
                  page.</td>

              </tr>
            </tbody>
          </table>

### Check Anchors in B2C Commerce Einstein

Confirm that B2C Commerce Einstein anchors are properly populated with the `context-object` attribute.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:15.8%">
              <col style="width:31.5%">
              <col style="width:52.7%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57461e384">Page</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57461e387">Description</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57461e390">Example</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e384 ">Product Details (PDP)</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e387 ">Verify that the product ID appears in the Integration Validator beside
                  anchors on the Recommendations tab.</td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e390 ">
                  <p>Example PDP slot tag:</p>
                  <p style="margin-bottom:0;">
                    <code>&lt;isslot id="pdp-you-may-like" description="PDP You May Like"
                              context="global" context-object="${pdict.Product}"/&gt;</code>
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e384 ">Category</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e387 ">Verify that the category ID appears in the Integration Validator beside
                  anchors on the Recommendations tab.</td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e390 ">
                  <p>Example category slot tag:</p>
                  <p style="margin-bottom:0;">
                    <code>&lt;isslot id="recomm-category-anchor" description="Product page
                              slot" context="global"
                              context-object="${pdict.ProductSearchResult.category}"/&gt;</code>
                  </p>
                </td>

              </tr>
            </tbody>
          </table>

## Common Errors

Find common B2C Commerce Einstein Recommendation Validator errors on a SiteGenesis or Storefront Reference Architecture (SFRA) storefront, and how to fix them. These repairs don't apply to PWA Kit or Storefront Next storefronts.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:15.822784810126581%">
            <col style="width:29.27215189873418%">
            <col style="width:54.90506329113924%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57461e479">Error Type</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57461e482">Error</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57461e485">Repair</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Error Type" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d57461e479 ">Data Error</td>

              <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e482 ">Availability allocation is defined as 0 on a base product in Business
                Manager.</td>

              <td data-label="Repair" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e485 ">
                <ul>
                  <li>Remove inventory definitions when possible. This action results in an
                    allocation of N/A.</li>

                  <li>If you require a base product ID allocation, define a valid amount of
                    allocation (for example, 100).</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e482 ">Data doesn't appear for the Einstein Dashboard in the Reports and
                Dashboards tool.</td>

              <td data-label="Repair" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e485 ">
                <p>The Einstein Dashboard needs viewProduct and viewReco events to fire
                  properly. If data doesn't appear in the Einstein Dashboard, make sure that
                  you're using the correct <code>isobject</code> statement.</p>
                <ul>
                  <li>
                    <strong>viewProduct event</strong>—Check the global product detail page template
                    for the <code>&lt;isobject object="${product}"
                              view="detail"&gt;</code> statement.
                  </li>

                  <li>
                    <strong>viewReco</strong>—Check content slots for the <code>&lt;isobject
                              object="${product}" view="recommendation"&gt;</code> statement.
                  </li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Error Type" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d57461e479 ">Storefront Error</td>

              <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e482 "><code>viewProduct</code> isn't firing.</td>

              <td data-label="Repair" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e485 ">Use <code>&lt;isobject object="${product}"
                        view="detail"&gt;</code> on global product detail page templates.</td>

            </tr>
            <tr class="">
              <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e482 "><code>viewReco</code> isn't firing.</td>

              <td data-label="Repair" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e485 ">
                <p>Make sure that you use <code>&lt;isobject object="${product}"
                        view="recommendation"&gt;</code> in your content slots.</p>
                <p style="margin-bottom:0;">For Page Designer implementations, SFRA versions 6.0 and higher include the
                  code necessary to properly set object context.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e482 "><code>clickReco</code> isn't firing.</td>

              <td data-label="Repair" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e485 ">
                <p>Use the Validator to check for clickReco. If it's missing, check the page
                  with the recommendations that you clicked for viewReco.</p>
                <p style="margin-bottom:0;">If viewReco is there, make sure that its product ID matches the product ID
                  in the viewProduct activity on the page after you click. If the IDs don't
                  match, make sure that the <code>isobject</code> tag is configured
                  correctly.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e482 "><code>viewCategory</code> or <code>viewSearch</code>
                isn't firing.</td>

              <td data-label="Repair" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e485 ">If you use an <code>isobject</code> tag when rendering each product
                tile, the tracking of these events happens automatically. If the events don't
                fire, check the product tile code.</td>

            </tr>
            <tr class="">
              <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e482 ">The price is incorrect because the template uses the base product
                price.</td>

              <td data-label="Repair" class="slds-cell-wrap" style="vertical-align:top;" headers="d57461e485 ">Fix the template API to call on variation price definitions instead of the
                base product ID.</td>

            </tr>
          </tbody>
        </table>

#### See Also

- [Preview Recommender Output in B2C Commerce Einstein](https://help.salesforce.com/s/articleView?id=cc.b2c_preview_recommender_output.htm&release=264.0.0&type=5 "Preview the products that a B2C Commerce Einstein recommender returns for the anchors you specify.")
- [Review B2C Commerce Einstein Recommendations Reporting](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_recommendations_reporting.htm&release=264.0.0&type=5 "Using the Einstein Dashboard in Reports and Dashboards, review the performance of Einstein recommendations.")