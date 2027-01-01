---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b88d18b7f50ffbfc87f6755c89ab5c1a148c97b0a142cfeddab2a887eabc015
title: Create Sample Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sample_management_create_sample_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sample_management_create_sample_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df2a150727afb3f20630d00e1c62b7ce467ef04c840586b4e20ee7f0d61b1cac
description: Create products that are classified as samples in your catalog. Only these products will be available for selection in the Sample Request flow. This ensures that only sample products are available for sample distribution and prevents users from accidentally shipping bulk commercial products as free samples.
products:
  - Manufacturing
release: "264"
---
# Create Sample Products

Create products that are classified as samples in your catalog. Only these products will be available for selection in the Sample Request flow. This ensures that only sample products are available for sample distribution and prevents users from accidentally shipping bulk commercial products as free samples.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
                Editions</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note A Standard Product represents your commercial inventory. A Sample is a specialized product record used for evaluation. For example, High-Grade Lubricant is your Standard Product. You create a separate product record with the Specification Type as Sample for the 50ml evaluation version of that same lubricant.

To set up Sample Management:

1. From the App Launcher, select Products, and click **New**.
2. Select **Sample** as the specification type and click **Next**.
    
    Only products marked as "Sample" are available for selection in the Sample Request flow. Standard Product refers to regular, commercial off-the-shelf inventory.
    
    The New Product: Sample page appears. Start by entering the required product name.
3. Enter the required product information. For more information on the fields, see Create Products.
4. Click **Save**.

![Sample Product](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_sample_product.jpg)