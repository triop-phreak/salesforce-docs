---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ccd0946d98d6590ee4248171b94e2f0cc6e6b81341c2863f97e11350bdf2ca5
title: Create Asset Warranties in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_warrantycreate_asset_warranties_in_automotive_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_warrantycreate_asset_warranties_in_automotive_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df1159eebcb05157d0f02192d8c2de7fd9d31c9c6a35b31a936d2c10965d046c
description: To assign a warranty term to an asset, create an asset warranty. An asset automatically inherits the warranty terms associated with the related product. But if you want to change the terms at the asset level, specify any extensions or exclusions for the asset warranty term.
products:
  - Automotive
release: "264"
---
# Create Asset Warranties in Automotive Cloud

To assign a warranty term to an asset, create an asset warranty. An asset automatically inherits the warranty terms associated with the related product. But if you want to change the terms at the asset level, specify any extensions or exclusions for the asset warranty term.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61366e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61366e63 ">To create asset warranties:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61366e63 ">Warranty Lifecycle Management permission set</td>

          </tr>
        </tbody>
      </table>

1. From a Warranty Term record, on the Asset Warranties related list of the Related tab, click **New**.
    
    You can also open an Asset record in the Automotive tab and click New on the Asset Warranties related list on the Warranties tab.
2. Select a warranty term that this asset warranty term extends.
3. Enter the start and end dates for the warranty.
4. Select the asset.
5. Select a price book.
6. Select the type of exchange offered by this asset warranty term.
7. Enter the description of exclusions associated with this warranty.
8. To indicate whether the warranty term can be transferred to a new owner, select **Transferable**.
9. For Warranty Type, select **Repair**, **Standard**, **Supplier**, or a custom value.
10. Enter the percentage of labor covered by this warranty term.
11. Enter the percentage of expenses covered by this warranty term.
12. Enter the percentage of parts covered by this warranty term.
13. Enter the end dates for Labor Covered, Expenses Covered, and Parts Covered.
14. Click **Save**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_example.png)

Example

The warranty manager at Neo Motors, a manufacturer, defines a warranty term to cover all assets for their Neo Engine product with the following details.

- Warranty Term Name: Neo Engine Standard Warranty
- Active: True
- Warranty Type: Standard
- Labor Covered: 60%
- Expenses Covered: 50%

She creates a product warranty term to assign the warranty term to the Neo Engine S95 product.

A dealer at Dream Dallas Dealers requests the warranty manager to extend the labor coverage for the Neo Engine S95 asset to 85% for repair scenarios. The warranty manager creates an asset warranty term with the following details:

- Warranty Term: Neo Engine Standard Warranty
- Warranty Type: Repair
- Asset: Neo Engine S95
- Labor Covered: 85%

The asset warranty extends the labor covered for the Neo Engine S95 asset to 85% but the expenses covered for the asset remain 50% as specified in the standard warranty term.