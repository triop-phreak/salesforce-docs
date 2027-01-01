---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cb7832288f81abe2d386ab66a2a735ca26b932333b3c79a01f75e2ae6ee6c08
title: Create a Product Service Campaign Work Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_psc_scope_create_pscwt.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_psc_scope_create_pscwt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74afa52fd0eafd5ec042e2a21318c97a8522cced7716c87dafc2dd73548a9646
description: Specify information about the eligible work types that can be associated with a product service campaign.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Product Service Campaign Work Type

Specify information about the eligible work types that can be associated with a product service campaign.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26283e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26283e71 ">To create and update Product Service Campaign Work Types</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26283e71 ">Product Service Campaign permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Product Service Campaign Work Types**.
2. Click **New**.
    
    The name of the record is automatically populated.
3. Provide values for these fields.
    
    |  |  |
    | --- | --- |
    | Product Service Campaign | The product service campaign associated with the product service campaign work type. |
    | Work Type | The work type associated with the product service campaign work type. |
4. Save your work.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_example.png)

Example

Neo Motors, an automotive OEM, has received multiple customer and dealer complaints about the Neo Sedan NXi vehicle. Upon investigation, they find out that they need to repair the Seat Adjuster bolt for all the 2023-2024 models. The compliance officer at Neo Motors files a product service campaign group definition record for a quality recall with a high severity.

He creates product service campaign definition records for the Neo Sedan NXi vehicles based on the data received.

He creates a product service campaign group definition causal item record for the 2023-2024 Seat Adjuster bolt and captures the remediation type as Replace. He selects a replacement type of Product Return with Credit for the impacted vehicles in the inventory of the dealers associated with Neo Motors, such as Jiyoo Limited and Lizen Partners. He requests these dealerships to provide support to the customers who have purchased a Neo Sedan NXi vehicle.

In the Bangalore region, he selects Lara Limited, the supplier with the maximum number of unsold and impacted inventory items as the preferred partner. He communicates to them to stop sales for the seat adjuster bolt and requests to retrieve the unsold inventory.

He creates Product Service Work Type records for Vehicle Service and Vehicle Repair so that these can be associated to the product service campaign records for the recall.

After defining all the required information for the recall in the respective records, he hands it over to the service managers who create the product service campaign records for executing this recall.