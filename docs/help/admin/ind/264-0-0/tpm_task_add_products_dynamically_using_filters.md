---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56d85ac49f71559a85290308168d9699ee0bfcab4cc172a89ca43235ce3d5f7d
title: Use Filters to Add Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_add_products_dynamically_using_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_add_products_dynamically_using_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be39ea0136768ba3b08fec6c7acf30d5adb673f4f72a0b9f61eef00964dd390a
description: The product filters that appear in the promotion depend on the sales org that you selected in the promotion template.
products:
  - Consumer Goods
release: "264"
---
# Use Filters to Add Products

The product filters that appear in the promotion depend on the sales org that you selected in the promotion template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the promotion to which you want to add products.
2. Click **Edit**.
3. Select a promotion.
4. On the Products tab, click **Manage Products**.
5. From the Filters panel, select one or more options, and then click **Apply**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note
    
    - You can also add products manually by clicking Add Fixed Products.
    - To show the BOM column of your promotion, always set the BOM Handling option of the promotion templates to Consider BOMs. Its value depends on whether the product is a BOM product.
    - Click **Clear All** to remove all dynamic and fixed products and reset all active filters. Click **Apply** to commit your changes or Cancel to restore the previous state. These considerations and limitations apply:
        - Clear All affects only the Manage Products view. The promotion card doesn't update until you click Apply.
        - To customize the visibility and editability of Clear All, use the EARright API.
        - Clear All is visible when the `Enable_Clear_All__c` feature flag is enabled. To update the managed package, add the `Enable_Clear_All__c` field to the promotion template layout.
        - Clear All is disabled if the promotion is frozen or if the promotion phase isn't Preparation, Planning, or Modeling.