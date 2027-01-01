---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f18644bffbdba4d85954155a43f9dc8e7c89e70854709f67ddc215e27827af2
title: Create a Product Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_admin_create_product_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_admin_create_product_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5742a7425cd6cb7f1f9100f73560911be322c37d33979126ffd83153c47240da
description: Create a product template to control which sales organization can use a product or product group, and whether entering a price is required.
products:
  - Consumer Goods
release: "264"
---
# Create a Product Template

Create a product template to control which sales organization can use a product or product group, and whether entering a price is required.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d118645e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118645e66 ">To create a product template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118645e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

When you create a product using a product template, the product is available only in the sales organization that the template is assigned to.

Create at least two product templates for your sales organization: one for products and the other for product groups. Product Groups are also Product2 records.

1. From the App Launcher, find and select **Product Templates**.
2. Click **New**.
3. For the template type, select **Product Group**, and click **Next**.
4. Enter a name for the product template, and select **Active**.
5. If it's required to enter the price for the products using the template, select **Price Required**.
6. Select the sales organization that the template belongs to.
7. Save your changes.
8. Enter descriptions for the template in languages that are configured for the sales organization that you selected.
9. Repeat these steps to create a product template by selecting **Product** for the template type.