---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09fabcfa7d9ae4692c137b2b278b1c5dd09cb9c250ff117dffde2ed2879daea7
title: Define New Discount Items in the Product Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_define_new_discount_items_in_the_product_console_203338.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_define_new_discount_items_in_the_product_console_203338.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 318d9aed57f4f163866225d5246016da7a2cbb440cef44b6a4971b381bec4860
description: After creating a discount, you can define the products that a discount applies to.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Define New Discount Items in the Product Console

After creating a discount, you can define the products that a discount applies to.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Skip this step if you select the option "Applies to All Item in Cart" when you create a new discount. The New Discount Item button located in the Discount Items facet is disabled if you select the option "Applies to All Item in Cart" in the General Properties facet.

![Applies to All Item in Cart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/discount_items_disabled.png)

1. Search for and open an existing discount.
2. Click the Discount Items facet and click **New Discount Item**.
    
    ![New Discount Item](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/discount_items_general_properties.png)
3. In the General Properties area, enter the following information.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Discount Items, General Properties Fields and
                          Descriptions">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d398680e89">
                  <p style="margin-bottom:0;">General Properties Fields</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d398680e95">
                  <p style="margin-bottom:0;">Descriptions</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="General Properties Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d398680e89 ">
                  <p style="margin-bottom:0;">Types</p>
                </td>

                <td data-label="Descriptions" class="slds-cell-wrap" style="vertical-align:top;" headers="d398680e95 ">
                  <p style="margin-bottom:0;">Search for the Product or Catalog/Category and select the one
                    to which you want to apply the discount.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="General Properties Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d398680e89 ">
                  <p style="margin-bottom:0;">Product or Catalog/Category</p>
                </td>

                <td data-label="Descriptions" class="slds-cell-wrap" style="vertical-align:top;" headers="d398680e95 ">
                  <p>Select the item to which you want to apply the discount.
                    Options are product or catalog/category. Catalog/Category is a
                    grouping of products. You must configure a product in the Product
                    Console and add it to the price list before you can apply a
                    discount.</p>
                  <p style="margin-bottom:0;">Depending on the type you select, search for
                    and select the Product or Catalog/Category to which this discount
                    applies.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="General Properties Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d398680e89 ">
                  <p style="margin-bottom:0;">Active</p>
                </td>

                <td data-label="Descriptions" class="slds-cell-wrap" style="vertical-align:top;" headers="d398680e95 ">
                  <p style="margin-bottom:0;">Select Active.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="General Properties Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d398680e89 ">
                  <p style="margin-bottom:0;">Effective From</p>
                </td>

                <td data-label="Descriptions" class="slds-cell-wrap" style="vertical-align:top;" headers="d398680e95 ">
                  <p style="margin-bottom:0;">Enter the start date for the discount item.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="General Properties Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d398680e89 ">
                  <p style="margin-bottom:0;">Effective Until</p>
                </td>

                <td data-label="Descriptions" class="slds-cell-wrap" style="vertical-align:top;" headers="d398680e95 ">
                  <p style="margin-bottom:0;">Enter the end date for the discount item. The end date takes
                    precedence over the duration. If you do not specify an end date, the
                    discount uses the time specified in duration. If you do not specify
                    an end date or duration, the discount never expires.</p>
                </td>

              </tr>
            </tbody>
          </table>
4. Click **Save**.
5. After you create the discount item, you can edit or delete it at any time.