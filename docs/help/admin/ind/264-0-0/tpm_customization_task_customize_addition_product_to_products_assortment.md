---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58be82c2d6415b2e39e9f24b8bf552024b42efb912429f27bcd1a03c860dd30e
title: Customize the Product Assortments Lightning Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_customization_task_customize_addition_product_to_products_assortment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_customization_task_customize_addition_product_to_products_assortment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e0d2fefdb5424e6641bb3c69d9cb75fc0297943a3a85f1ea208566a337cfeb8
description: Create a Visualforce page for adding products to a planning assortment, then add it to the Product Assortments Lightning page.
products:
  - Consumer Goods
release: "264"
---
# Customize the Product Assortments Lightning Page

Create a Visualforce page for adding products to a planning assortment, then add it to the Product Assortments Lightning page.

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
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d112993e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112993e66 ">To add a customized VF page for adding products to assortment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112993e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

To customize the planning assortment list, create a Visualforce (VF) page. This page appears when products are added to a planning assortment list.

Add the VF page to the Product Assortments Lightning page.

1. [Create a Visualforce Page](https://help.salesforce.com/s/articleView?id=platform.pages_creating.htm&type=5&language=en_US)
2. Add the VF page to the Product Assortment Lightning page.
    1. From Setup, in the Quick Find box, enter Lightning App Builder, and select **Lightning App Builder**.
    2. On the Product Assortment Lightning page, click **Clone**.
    3. Click **ProductAssortmentComponent**.
    4. In Add Products Replace, enter the name for the VF page you created..
    5. Save your changes.
    6. Activate the new page.