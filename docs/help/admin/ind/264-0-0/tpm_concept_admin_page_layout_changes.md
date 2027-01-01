---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0b0084b7fc4d0e13d4482a153a41fbe2dd4d748c2daf3c017cb8420542daa9d
title: Page Layout Changes for Product and Assortment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_admin_page_layout_changes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_admin_page_layout_changes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d4bc312053915fe3c9f25b7d4f924d6fed634a328b39b034dbc92a402487c16
description: You can access advanced product and assortment by changing the page layouts for Product, Assortment, Assortment Product, and Store Assortment objects.
products:
  - Consumer Goods
release: "264"
---
# Page Layout Changes for Product and Assortment

You can access advanced product and assortment by changing the page layouts for Product, Assortment, Assortment Product, and Store Assortment objects.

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

Make these page layout changes for each object:

- Product: Ensure that the page layout for the CGCloud\_Batch\_User, CGCloud\_User\_Profile, and CGCloud\_User\_Profile\_Non\_Sales profiles for both Product and Product Group record types as Product Layout 2.
- Assortment:
    - Ensure that the page layout for the CGCloud\_Batch\_User, CGCloud\_User\_Profile, and CGCloud\_User\_Profile\_Non\_Sales profiles is Assortment Layout 2.
    - On the Assortment Layout 2 page, add these related lists:
        - Store Assortments
        - Order Templates
        - Listing Modules
        - Product Assortment Categories
    - On Lightning Record Pages, activate the Product Assortment Lightning option for desktops.
        1. From Setup, go to Object Manager, and then find and select **Assortment**.
        2. To see the Lightning Record Pages tab, on the Assortment page, select **Lightning Record Pages**.
        3. Select **Product Assortment Lightning**.
        4. On the Product Assortment Lightning page, click **View**.
        5. On Lightning App Builder, click **Activation**.
        6. Assign the page as org default.
        7. Select **Desktop**, and then click **Next**.
        8. Save your changes.
- Assortment Product:
    - Ensure that the page layout for the CGCloud\_Batch\_User and CGCloud\_User\_Profile\_Standard profiles is Assortment Product Layout 2.
- Store Assortment:
    - Ensure that the page layout for the CGCloud\_Batch\_User and CGCloud\_User\_Profile\_Standard profiles is Store Assortment Layout 2.