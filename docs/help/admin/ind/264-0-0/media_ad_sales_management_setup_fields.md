---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a59da07672d1f9b5064f2dd10148d6d106aa1ec1f8e01f17b95bd5812b023a0
title: Page Layout Changes for Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65fd8032f4b5b01ea453aba5f5b973f1bdc9c619075bc51c627a932584604003
description: Some of the object fields provided with Advertising Sales Management aren't added to the default page layouts in your Salesforce instance. Based on the company's requirements, add the fields that ad sales admins are most likely to use while adding media properties, product portfolio, and targeting options in Salesforce. Create a page layout that's tailored for direct-sales advertisement campaigns.
products:
  - Media
release: "264"
---
# Page Layout Changes for Advertising Sales Management

Some of the object fields provided with Advertising Sales Management aren't added to the default page layouts in your Salesforce instance. Based on the company's requirements, add the fields that ad sales admins are most likely to use while adding media properties, product portfolio, and targeting options in Salesforce. Create a page layout that's tailored for direct-sales advertisement campaigns.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

Here are the list of fields that admins can add to their page layouts:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19601e68">Business Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19601e71">Objects</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19601e74">Field to Add in Page Layout</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d19601e68 ">The publisher offers discounts based on the ad space where an ad placement is served
              and the creative size of the ad placement.</td>

            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d19601e71 ">Ad Space Creative Size Type</td>

            <td data-label="Field to Add in Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d19601e74 ">
              <ul>
                <li>Price Adjustment Type</li>

                <li>Price Adjustment Value</li>

                <li>Rank</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d19601e68 ">The publisher offers discounts based on the ad space where an ad placement is
              served.</td>

            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d19601e71 ">Ad Space Spec Product</td>

            <td data-label="Field to Add in Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d19601e74 ">
              <ul>
                <li>Price Adjustment Type</li>

                <li>Price Adjustment Value</li>

                <li>Rank</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d19601e68 ">The publisher offers discounts based on the targeting criteria of an ad
              placement.</td>

            <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d19601e71 ">Ad Target Segment Value</td>

            <td data-label="Field to Add in Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d19601e74 ">
              <ul>
                <li>Price Adjustment Type</li>

                <li>Price Adjustment Value</li>

                <li>Rank</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note If you aren't able to view the default page layouts of objects in Object Manager, create a record for the object from the object list view. When you try to create a record for an object, the default page layout of the object is automatically added in Object Manager.

## Ad Opportunity Page Layout for Direct Sales Advertisement Campaigns

The standard page layout of Ad Opportunity requires media planners and sales reps to associate a buyer to advertisement campaigns. But in most direct-sales type advertisement campaigns, a buyer isn't involved. Admins can create a page layout for the Ad Opportunity object that doesn't include the Buyer field.

After you create a page layout for Ad Opportunity, add the Ad Opportunity related list to the Opportunity page layout.

#### See Also

- [_Salesforce Help_: Create Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layoutcreate.htm&language=en_US)