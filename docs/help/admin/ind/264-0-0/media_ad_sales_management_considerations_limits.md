---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4607b428ddc70e8136d2a7e845fec941668e8850985ec45149efaed0d0ad638b
title: Advertising Sales Management Limits and Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_considerations_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_considerations_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9e4e2bdb52d9c569bc422b37fb1f83d191b841eda73a64a4a4732fd27a809fe
description: Keep these limits and considerations in mind while implementing Advertising Sales Management.
products:
  - Media
release: "264"
---
# Advertising Sales Management Limits and Considerations

Keep these limits and considerations in mind while implementing Advertising Sales Management.

## Limits

Publishing organizations of all sizes can use Advertising Sales Management to manage their complete ad sales business in Salesforce. When implementing Advertising Sales Management for a publisher and onboarding their employees on Advertising Sales Management, keep these key limits related to media plan and order configuration.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114998e46">Limit</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114998e49">Media Plan Limit Details</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114998e52">Order Limit Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d114998e46 ">Quotes and orders for advertisement campaigns can support up to 50,000 related
              records</td>

            <td data-label="Media Plan Limit Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d114998e49 ">
              <p>A quote for a media plan consist of line items and an ad quote. The ad quote consists of
                lines that correspond to quote line items. Each quote line item is associated with a set of
                attributes. Each ad quote line is associated with a set ad placement configuration records
                such as ad space specification, ad creative size type, and ad quote line delivery
                frequency.</p>
              <p>For media plans that include ad placement bundles, a quote line and an ad quote line is
                created for each product that's part of an ad placement bundle and the bundle itself.</p>
              <p style="margin-bottom:0;">All of these records related to a media plan can't exceed 50,000. The number of ad
                placements that can be added to media plans differ based on the configuration of media
                plans.</p>
            </td>

            <td data-label="Order Limit Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d114998e52 ">
              <p>An order for an advertisement campaign consists of products and ad order items. Like
                quote line items and ad quote line items, order products are associated with attributes and
                ad order items are associated with ad placement configuration records.</p>
              <p style="margin-bottom:0;">In Advertising Sales Management, media plan quotes are converted to orders. So, the
                number of ad placements that a media plan quote can consist of automatically becomes a
                limit for the number of products that advertisement campaign orders can consist of.</p>
            </td>

          </tr>
        </tbody>
      </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Example <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114998e103">Example Media Plan Configurations</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114998e106">Count of Records in Example Media Plan Configurations</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Example Media Plan Configurations" class="slds-cell-wrap" style="vertical-align:top;" headers="d114998e103 ">
                  <p>A media plan can consist of up to 500 ad placements when:</p>
                  <ul>
                    <li>Each ad quote line has an average of 100 related configuration records</li>

                    <li>Each quote line item has an average of five attributes</li>

                    <li>Ad placement bundles combined include up to 50 child products without any grandchild
                      products.</li>

                  </ul>
                </td>

                <td data-label="Count of Records in Example Media Plan Configurations" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d114998e106 ">
                  <ul>
                    <li>Records for media plan:<ul>
                        <li>Quote: 1</li>

                        <li>Ad Quote: 1</li>

                      </ul>
                    </li>

                    <li>Records for each ad placement:<ul>
                        <li>Quote Line Item: 1</li>

                        <li>Ad Quote Line: 1</li>

                      </ul>
                    </li>

                    <li>Records for each ad placement configuration:<ul>
                        <li>Quote Line Item Attribute: 3</li>

                        <li>Ad Quote Line Ad Space Specification: 1</li>

                        <li>Ad Quote Line Creative Size Type: 4</li>

                        <li>Ad Quote Line Delivery Frequency: 1</li>

                        <li>Ad Quote Line Delivery Schedule: 1</li>

                        <li>Ad Quote Line Hiatus: 2</li>

                        <li>Ad Quote Line Target Expression: 1</li>

                        <li>Ad Quote Line Target Value: 30</li>

                      </ul>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Example Media Plan Configurations" class="slds-cell-wrap" style="vertical-align:top;" headers="d114998e103 ">
                  <p>A media plan can consist of up to 250 ad placements when:</p>
                  <ul>
                    <li>Each ad quote line has an average of 200 related configuration records</li>

                    <li>Each quote line item has an average of 10 attributes</li>

                    <li>Ad placement bundles combined include up to 20 child products without any grandchild
                      products.</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

Here's how records are counted for media plans:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114998e221">Configuration</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114998e224">Record Count</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d114998e221 ">Media plan: Thanksgiving Campaign for Acme</td>

                <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d114998e224 ">
                  <ul>
                    <li>Quote: 1</li>

                    <li>Ad Quote: 1</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d114998e221 ">Ad placement 1: Pre-roll video</td>

                <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d114998e224 ">
                  <ul>
                    <li>Quote Line Item: 1</li>

                    <li>Ad Quote Line: 1</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d114998e221 ">
                  <p>Ad placement 1 configuration:</p>
                  <ul>
                    <li>Ad space: Home page pre-roll</li>

                    <li>Creative size: 160 by 600 pixels</li>

                    <li>Skippable (attribute): Yes</li>

                    <li>Delivery frequency:<ul>
                        <li>1,000 impressions for 2 weeks</li>

                        <li>500 impressions for 2 days</li>

                      </ul>
                    </li>

                    <li>Delivery schedule:<ul>
                        <li>Monday to Friday from 8:00 PM from 10:00 PM</li>

                        <li>Saturday and Sunday from 10:00 AM to 11:00 PM</li>

                      </ul>
                    </li>

                    <li>Delivery hiatus:<ul>
                        <li>October 5 between 2:00 PM and 3 PM</li>

                        <li>October 11 between 7:30 AM and 7:30 AM</li>

                      </ul>
                    </li>

                    <li>Target value:<ul>
                        <li>City includes:<ul>
                            <li>New York</li>

                            <li>San Francisco</li>

                            <li>Austin</li>

                            <li>Denver</li>

                          </ul>
                        </li>

                        <li>Interest includes:<ul>
                            <li>Food</li>

                            <li>Novels</li>

                            <li>Travel</li>

                          </ul>
                        </li>

                      </ul>
                    </li>

                    <li>Target expression (AND criteria):<ul>
                        <li>Condition 1: Age is more than 18</li>

                        <li>Condition 2: Relationship status equals Married</li>

                        <li>Condition 3: Lifestyle equals Healthy Eating</li>

                      </ul>
                    </li>

                  </ul>
                </td>

                <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d114998e224 ">
                  <ul>
                    <li>Ad Quote Line Ad Space Specification: 1</li>

                    <li>Ad Quote Line Creative Size Type: 1</li>

                    <li>Quote Line Item Attribute: 1</li>

                    <li>Ad Quote Line Delivery Frequency: 2</li>

                    <li>Ad Quote Line Delivery Schedule: 2</li>

                    <li>Ad Quote Line Hiatus: 2</li>

                    <li>Ad Quote Line Target Value: 7</li>

                    <li>Ad Quote Line Target Expression: 1</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d114998e221 ">Ad placement 2: Banner</td>

                <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d114998e224 ">
                  <ul>
                    <li>Quote Line Item: 1</li>

                    <li>Ad Quote Line: 1</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d114998e221 ">
                  <p>Ad placement 2 configuration:</p>
                  <ul>
                    <li>Ad space:<ul>
                        <li>Home page</li>

                        <li>Sports page</li>

                      </ul>
                    </li>

                    <li>Creative size:<ul>
                        <li>160 by 600 pixels</li>

                        <li>468 by 60 pixels</li>

                      </ul>
                    </li>

                    <li>Skippable (attribute): Yes</li>

                    <li>Delivery frequency:<ul>
                        <li>1,000 impressions for 2 weeks</li>

                        <li>500 impressions for 2 days</li>

                        <li>10 impressions every hour</li>

                      </ul>
                    </li>

                    <li>Delivery schedule:<ul>
                        <li>Everyday from 8:00 PM from 10:00 PM</li>

                      </ul>
                    </li>

                    <li>Delivery hiatus:<ul>
                        <li>November 22 between 12:01 AM and 11:59 PM</li>

                        <li>October 11 between 7:30 AM and 7:30 AM</li>

                      </ul>
                    </li>

                    <li>Target value:<ul>
                        <li>States includes:<ul>
                            <li>California</li>

                            <li>Texas</li>

                            <li>New York</li>

                            <li>Florida</li>

                            <li>Illinois</li>

                            <li>Ontario</li>

                            <li>British Columbia</li>

                            <li>Alberta</li>

                            <li>Quebec</li>

                            <li>Manitoba</li>

                            <li>Victoria</li>

                            <li>New South Wales</li>

                            <li>Queensland</li>

                            <li>Western Australia</li>

                            <li>South Australia</li>

                          </ul>
                        </li>

                        <li>Device excludes: Desktop</li>

                      </ul>
                    </li>

                  </ul>
                </td>

                <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d114998e224 ">
                  <ul>
                    <li>Ad Quote Line Ad Space Specification: 2</li>

                    <li>Ad Quote Line Creative Size Type: 2</li>

                    <li>Ad Quote Line Delivery Frequency: 3</li>

                    <li>Ad Quote Line Delivery Schedule: 1</li>

                    <li>Ad Quote Line Hiatus: 1</li>

                    <li>Ad Quote Line Target Value: 16</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

## Considerations

- In orgs that have Advertising Sales Management on Salesforce Platform, you must not install managed package solutions for:
    
    - Communications, Media, and Energy (CME)
    - Industries EPC
    - Industries CPQ
    - Order Management
    - Advertising Sales Management
    - Omnistudio
    
    With Media Cloud - Advanced on Salesforce Platform, you get access to Revenue Cloud which supports functional areas such as product catalog, pricing and order management on Salesforce Platform. For Omnistudio, use the [standard Omnistudio content and runtime](https://help.salesforce.com/s/articleView?id=xcloud.os_standard_omnistudio_content_and_runtime.htm&language=en_US).
- Bundled products can consist of up to 50 child products.
    
    If a bundled product includes child bundles, the total number of child products in both the child bundles and the parent bundle combined must not exceed 50.
- Product configuration rules can only be created using Standard Configurator of Product Configurator.
- In orgs that have multiple active currencies, media plans, proposals, and orders automatically inherit the associated opportunity's currency.
- Media Cloud supports a limited set of user interface (UI) languages.
    
    To learn about the UI languages supported for Media Cloud, see [User Interface Language Support](https://help.salesforce.com/s/articleView?id=xcloud.faq_getstart_language_support_ui.htm&language=en_US).
- Advertising Sales Management doesn’t support quote sync. Changes to ad quote lines don’t update opportunity products or the opportunity amount.