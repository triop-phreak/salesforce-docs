---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3676b5fc19831962204b0ccaa33d758adc8ba75e46339f06f857d409b797c1a
title: Create Assets to Model Vehicles and Parts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_create_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_create_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f3c02340692c3aa0867f34fc444cb41018c0f3545a8362a5b6a0dbc84276378
description: Track the lifecycle of each asset right from production to retirement with Asset records in Automotive Cloud. You can create assets to represent the vehicles as well as the parts and accessories that you sell to customers. Capture key details such as the related account, product, and contact, purchase and installation dates, and quantity and price of the asset.
products:
  - Automotive
release: "264"
---
# Create Assets to Model Vehicles and Parts

Track the lifecycle of each asset right from production to retirement with Asset records in Automotive Cloud. You can create assets to represent the vehicles as well as the parts and accessories that you sell to customers. Capture key details such as the related account, product, and contact, purchase and installation dates, and quantity and price of the asset.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90518e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90518e63 ">To create assets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90518e63 ">Automotive Foundation User permission set.</td>

          </tr>
        </tbody>
      </table>

Make sure your admin has added the relevant fields and related lists to the Asset page layout that’s assigned to you.

1. From the App Launcher, find and select **Assets**.
2. Click **New**.
3. Select a product. The Product Code gets automatically populated.
4. Enter a name for the asset.
5. Select an account, contact, or both to indicate who has purchased the asset.
6. Fill out the remaining fields as needed. See [Asset Fields](https://help.salesforce.com/s/articleView?id=service.assets_fields.htm&type=5&language=en_US).
7. To create hierarchical relationships between assets, use the Parent Asset field and the Child Assets related list on the Asset page.
8. If the asset is a competitor’s product, select **Competitor Asset**. If it’s produced or used internally, select **Internal Asset**.
9. If the asset is a vehicle that’s already in the system, search for and select a Vehicle record.
    
    If the Vehicle record is not yet created, you can create it after creating the Asset record.
10. If the asset is a serialized product like a part or accessory, enter the serial number.
11. Save your changes.

![Related lists for an asset.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_assets_related_lists.png)

#### See Also

- [_Salesforce Help_: Customize the Asset Page for Automotive](https://help.salesforce.com/s/articleView?id=ind.auto_customize_asset_page_layout.htm&release=264.0.0&type=5 "While products represent the vehicles, parts, and accessories that your company sells, assets represent the specific products that your customers have purchased. Configure the Asset page layout to capture key information about the products that you’ve sold or installed, and add the Vehicle lookup to help users relate an asset with a vehicle. Add related lists that help your users view asset relationships and associated records.")