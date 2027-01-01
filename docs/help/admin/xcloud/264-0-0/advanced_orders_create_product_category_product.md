---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9611492e42120d67de596f18764c2ada788e7f37d121f79f4f6f85c72a008a8
title: Create Product Category Product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/advanced_orders_create_product_category_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_product_category_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a98fb93764bb081c0a6a95af3c43464d6c919903a887ca2d2306fa134b6b7bd
description: Create junction records linking Product2 to ProductCategory.
release: "264"
---
# Create Product Category Product

Create junction records linking Product2 to ProductCategory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_editions_permissions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a></p>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the category that you created.
2. Click **Related**.
3. In the Products section, click **Assign Products**.
4. Select the products that you want to include.
5. Click **Next**.
6. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-advanced_orders-264-0-0-production-enus/ffd56517-9dac-48fc-8ff5-f8646ded748e/images/icon_note.png)

Note A product must be linked to a category within the catalog through a Product Category Product record. Otherwise, the product isn't available for selection on the order page, regardless of its qualification status.