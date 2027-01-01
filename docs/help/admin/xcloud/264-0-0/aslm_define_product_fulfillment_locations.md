---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2cc0d115c4a4ec0ef6f139dc323f036a7700de40f60bc6b44d4d4d3086e2238
title: Define Product Fulfillment Locations for Inventory Allocation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_define_product_fulfillment_locations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_define_product_fulfillment_locations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e17857dea4fb406013eab56ab96cbe2f3794d251dc486d5470db069389dfe515
description: To ensure correct inventory sourcing, define fulfillment locations for each product and account combination.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Define Product Fulfillment Locations for Inventory Allocation

To ensure correct inventory sourcing, define fulfillment locations for each product and account combination.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;language=en_US&amp;type=5" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20285e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20285e66 ">To create a product fulfillment location:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20285e66 ">Inventory allocation permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)

Note The Product Fulfillment Location record maps Inventory Allocation and Inventory Replenishment. While Allocation uses this record to identify a source for a soft reservation, Replenishment uses it to trigger stock movements when levels fall below a defined threshold. Assigning the Inventory Replenishment permission set ensures managers can fully manage these sourcing rules.

1. From the App Launcher, select **Product Fulfillment Locations**, and then click **New**.
2. Enter a unique name for product fulfillment location.
3. For Product, search and select the required product. For example, ‘Refrigerator’.
4. For Account, search and select the customer account. For example, ‘Acme’.
5. For Account Location, search and select the location of the product.
6. For Fulfillment Location, search and select the source location for allocating the product.
7. For Responsible User, search and select your user profile. This value isn't used to determine the fulfillment location.
8. Save your changes.