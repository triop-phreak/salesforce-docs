---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b87693a314ab9e7d77af41b1976e4851fbcaca999e2aa21e39e849760b0e643c
title: Amend Assets with the Managed Asset Viewer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_amend_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_amend_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 975f75d02ae4d03ecdf58d4f383b32bac832c59e532759447dd1e970d2996a0b
description: To meet changing customer needs and optimize revenue, use the asset lifecycle amendment action to modify products your customers purchased. The Managed Asset viewer on your Account or Contract page initiates these changes directly within the asset lifecycle.
products:
  - Revenue Cloud
release: "264"
---
# Amend Assets with the Managed Asset Viewer

To meet changing customer needs and optimize revenue, use the asset lifecycle amendment action to modify products your customers purchased. The Managed Asset viewer on your Account or Contract page initiates these changes directly within the asset lifecycle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d184915e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d184915e69 ">To amend assets: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d184915e69 ">
              <p>InitiateAmendment API permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Sales Rep persona permissions</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you amend an asset that has a derived price, we recommend you refresh your decision tables. Also, when derived pricing is enabled for amendments, the Net Unit Price of the derived product is not displayed in the amendment, however the total line amount will be accurate.

## Prerequisites

Before you begin:

1. Add the Managed Asset Viewer component to your preferred page layouts, such as the Account page layout.
2. Add the Assets related list to the Account or Contracts page to show the Managed Assets list.
3. To complete asset amendments in Managed Assets, add the component to the Contracts page layout.
4. Select a pricing source for the amendment on the asset record to price positive quantity amendment orders.
5. Refresh your decision tables before amending an asset that has a derived price.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important

- When you use the Contracts page layout, the system automatically adds the contract number to the amendment quote or order.
- If an asset has a future-dated amend, renew, or cancel transaction, you can’t initiate a transaction with an earlier start date.
- While you can change quantities for termed subscriptions, you can’t change the subscription end date during an amendment.
- If an amendment contains a negative delta quantity, the system calculates the total price based on prior asset sale prices by using a Last In First Out (LIFO) strategy for multiple prior transactions.
- For derived products, the amendment doesn’t show the Net Unit Price, but the total line amount remains accurate.

## Amend Assets

1. From the App Launcher, find and select **Accounts**.
2. In Accounts List View, select an account name.
3. Under Managed Assets, select the checkbox in the Asset Name column for the asset that you want to update. For bundled assets, select the parent asset instead of the child asset.
4. Select **Amend**.
5. Select the amendment date by using the calendar and click **Submit**.
    
    The transaction system creates an amendment quote or order based on your default flow and copies asset attribute values to line item attribute values.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note Deactivated product attributes don’t affect existing quote line item, order product, or asset attributes.
6. Update the quantity.
    
    You can’t reduce the quantity to less than the original asset quantity.
7. Add assets to the amendment quote if needed.
8. Review your amendment request and save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

![Use the Managed Assets transaction line editor's new Amend, Renew, and Cancel buttons to create new transactions to update assets.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qocal_managed_assets_tlt.png)