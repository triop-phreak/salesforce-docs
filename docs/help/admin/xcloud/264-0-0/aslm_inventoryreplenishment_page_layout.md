---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b8d435e02bc5bbdff1a73d1d54998232f2e44a48db63daeb7135e144cb2b518
title: Customize Product Item Page Layout for Inventory Replenishment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_inventoryreplenishment_page_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventoryreplenishment_page_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: caa78e5ba4d0433dea449aa1e2e9353d1af4fbb6bf36429915f60c24ea59f473
description: Help inventory managers easily identify the applicable replenishment policy for each product item by adding the Applicable Inventory Replenishment Policy related list on the product item record page.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Customize Product Item Page Layout for Inventory Replenishment

Help inventory managers easily identify the applicable replenishment policy for each product item by adding the Applicable Inventory Replenishment Policy related list on the product item record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8568e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8568e70 ">To customize page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8568e70 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Adding the Applicable Inventory Replenishment Policy related list to the product item page layout enables inventory managers to quickly view and manage replenishment policies associated with each product item.

1. From Setup, go to **Object Manager** and select **Product Item**.
2. Click **Page Layouts**.
3. Select the product item page layout that you want to customize.
4. From the palette, drag the required related lists to the **Related Lists** section.
    
    For inventory replenishment, add **Applicable Inventory Replenishment Policy** and other relevant related lists such as **Product Item Transactions**, **Product Transfers**, or Inventory Count Plans as needed.
5. Save your changes.

The product item record page displays the selected related lists, enabling users to access replenishment policies and related inventory information from a single location.