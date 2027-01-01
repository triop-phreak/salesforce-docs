---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9bf89909ae1b02942a915469f983f4226a28fa18447e562be553d7840230a18
title: Required Picklist Values for Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_picklist_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_picklist_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e026f1e23efa3b0d01ea8967ea4a7aaded3ea972ea62247ad989b6ce28ee5ea5
description: Configure picklist values for a list of Advertising Sales Management object fields to enable ad sales admins, media planners, sales reps, and ad operations specialists to manage the company's ad sales business in Salesforce.
products:
  - Media
release: "264"
---
# Required Picklist Values for Advertising Sales Management

Configure picklist values for a list of Advertising Sales Management object fields to enable ad sales admins, media planners, sales reps, and ad operations specialists to manage the company's ad sales business in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

You must add these picklist values before users start creating records related to the company's ad sales business such as account, ad servers, and quotes:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d95924e68">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d95924e71">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d95924e74">Picklist Value</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e68 ">Account</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e71 ">Type</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e74 ">
              <ul>
                <li>Advertiser</li>

                <li>Agency</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e68 ">Ad Opportunity</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e71 ">Campaign Strategy</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e74 ">
              <ul>
                <li>Brand Awareness</li>

                <li>Conversion</li>

              </ul>
              <p style="margin-bottom:0;">Add values that represent the different types of adverstiment campaings that you
                company works on.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e68 ">Ad Server Account</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e71 ">Account Type</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e74 ">
              <ul>
                <li>Advertiser</li>

                <li>Agency</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e68 ">Ad Server Account Contact</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e71 ">Contact Type</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e74 ">
              <ul>
                <li>Media Buyer</li>

                <li>Distributor</li>

              </ul>
              <p style="margin-bottom:0;">Add values that represent individuals from advertisers and agencies who have access
                to your company's external ad server instances.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e68 ">Product</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e71 ">Product Family</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e74 ">Digital</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e68 ">Ad Quote</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e71 ">Media Type</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e74 ">Digital</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d95924e68 ">Ad Quote Line</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e71 ">Delivery Frequency</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e74 ">
              <ul>
                <li>Frontloaded</li>

                <li>Evenly</li>

                <li>As fast as possible</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e71 ">Media Type</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e74 ">Digital</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e71 ">Pricing Model</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e74 ">
              <ul>
                <li>CPC</li>

                <li>CPM</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e71 ">Sponsorship Type</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e74 ">
              <ul>
                <li>Standard</li>

                <li>Sponsorship</li>

                <li>Network[Remnant inventory]</li>

                <li>Preferred</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e71 ">User Engagement Goal Type</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e74 ">
              <ul>
                <li>Daily</li>

                <li>Lifetime</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e71 ">User Engagement Goal Unit Type</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e74 ">
              <ul>
                <li>Clicks</li>

                <li>Impressions</li>

              </ul>
              <p style="margin-bottom:0;">Use the uppercase API value names: CLICKS and IMPRESSIONS.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d95924e68 ">Ad Order Item</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e71 ">Delivery Frequency</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e74 ">
              <ul>
                <li>Frontloaded</li>

                <li>Evenly</li>

                <li>As fast as possible</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e71 ">Media Type</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e74 ">Digital</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e71 ">Pricing Model</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e74 ">
              <ul>
                <li>CPC</li>

                <li>CPM</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e71 ">Sponsorship Type</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e74 ">
              <ul>
                <li>Standard</li>

                <li>Sponsorship</li>

                <li>Network[Remnant inventory]</li>

                <li>Preferred</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e71 ">User Engagement Goal Type</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e74 ">
              <ul>
                <li>Daily</li>

                <li>Lifetime</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e71 ">User Engagement Goal Unit Type</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e74 ">
              <ul>
                <li>Clicks</li>

                <li>Impressions</li>

              </ul>
              <p style="margin-bottom:0;">Use the uppercase API value names: CLICKS and IMPRESSIONS.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e68 ">Ad Quote Line Delivery Frequency</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e71 ">Delivery Period Unit</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e74 ">
              <ul>
                <li>Hours</li>

                <li>Days</li>

                <li>Weeks</li>

                <li>Months</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e68 ">Ad Order Item Delivery Frequency</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e71 ">Delivery Period Unit</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e74 ">
              <ul>
                <li>Hours</li>

                <li>Days</li>

                <li>Weeks</li>

                <li>Months</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e68 ">Ad Quote Line Delivery Schedule</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e71 ">Delivery Days</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e74 ">
              <ul>
                <li>Sunday</li>

                <li>Monday</li>

                <li>Tuesday</li>

                <li>Wednesday</li>

                <li>Thursday</li>

                <li>Friday</li>

                <li>Saturday</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e68 ">Ad Order Item Delivery Schedule</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e71 ">Delivery Days</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e74 ">
              <ul>
                <li>Sunday</li>

                <li>Monday</li>

                <li>Tuesday</li>

                <li>Wednesday</li>

                <li>Thursday</li>

                <li>Friday</li>

                <li>Saturday</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e68 ">Ad Target Category Segment</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e71 ">Data Type</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e74 ">Text Area With Validation</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e68 ">Ad Space Creative Size Type</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e71 ">Appearance Order</td>

            <td data-label="Picklist Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d95924e74 ">
              <ul>
                <li>Primary</li>

                <li>Companion</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Example The listed picklist values are the ones that are required to run your ad sales business in Advertising Sales Management. You can also add picklist values that are required for your company's business requirements. For example, if your company also uses CPA as a pricing model for ad products, add CPA as a picklist value of the Pricing Model field in the Ad Quote Line object. Or, if the ad placement delivery frequency of your company includes a custom frequency, you can add the custom frequency as a picklist value of the Delivery Frequency field in the Ad Quote Line Delivery Frequency and Ad Order Item Delivery Frequency objects.

#### See Also

- [_Salesforce Help_: Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&language=en_US)