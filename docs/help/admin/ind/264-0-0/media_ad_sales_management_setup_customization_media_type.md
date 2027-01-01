---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81cbef25ced523fbe2637b3143889d31b42373d326eca1ee930aa093b97912ac
title: Example of Setting Up Advertising Sales Management for Non-Digital Advertisment Campaigns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_customization_media_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_media_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 313584429d6417cb1209caeb685cb1ffaa067cd05c09367e0b8d61aaf344c6ea
description: Advertising Sales Management is designed to support advertisement campaigns across digital, print, and radio. Configure picklist values that enable Advertising Sales Management to support print and radio advertisement campaigns.
products:
  - Media
release: "264"
---
# Example of Setting Up Advertising Sales Management for Non-Digital Advertisment Campaigns

Advertising Sales Management is designed to support advertisement campaigns across digital, print, and radio. Configure picklist values that enable Advertising Sales Management to support print and radio advertisement campaigns.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

You must add these picklist values before users start creating records related to the company's print or radio ad sales business:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49125e68">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49125e71">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49125e74">PickList Value</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d49125e68 ">Product</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d49125e71 ">Product Family</td>

            <td data-label="PickList Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d49125e74 ">
              <ul>
                <li>Print</li>

                <li>Radio</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d49125e68 ">Ad Quote Line</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d49125e71 ">Media Type</td>

            <td data-label="PickList Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d49125e74 ">
              <ul>
                <li>Print</li>

                <li>Radio</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d49125e68 ">Ad Order Item</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d49125e71 ">Media Type</td>

            <td data-label="PickList Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d49125e74 ">
              <ul>
                <li>Print</li>

                <li>Radio</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [_Salesforce Help_: Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&language=en_US)