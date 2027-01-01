---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4d7e310c39705d7622978e039efec937b52a53d22cdccf84f52430724056dc9
title: Test a Product Class Decomposition Relationship
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_test_a_product_class_decomposition_relationship_230045.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_test_a_product_class_decomposition_relationship_230045.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe52e19a80929b518f9595799aa91524cafcfa4ae2b5ca0635ee65332742ed3e
description: To test if a decomposition relationship works, place an order for a bundle, select any one of the product tiers based on the attribute, and decompose the order to the same technical product.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Test a Product Class Decomposition Relationship

To test if a decomposition relationship works, place an order for a bundle, select any one of the product tiers based on the attribute, and decompose the order to the same technical product.

Before You Begin

- [Create a Product Class](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_a_product_class_229962.htm&release=264.0.0&type=5 "Create a product class and use the class to define the decomposition. This saves you time over having to create the same decomposition relationships and their mappings for each individual product.")
- [Associate Child Products in a Bundle with a Product Class](https://help.salesforce.com/s/articleView?id=ind.comms_t_associate_child_products_in_a_bundle_with_a_product_class_229905.htm&release=264.0.0&type=5 "After you've built the product class, you can link it to each tiered product.")
- [Create a Decomposition Relationship](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_a_decomposition_relationship_229808.htm&release=264.0.0&type=5 "Create a single decomposition relationship between the source product class and the destination technical product.")

With the single decomposition relationship using the product class, all products linked to the product class will share this decomposition relationship. Ensure the attribute carries through to the technical product, for example, the attribute that sets the orders apart for similar products might be the router speed or the amount of storage.

To test a product class decomposition relationship, follow these steps:

1. In the Lightning navigation bar, click Orders.
2. Click New.
3. Enter the required information in the New Order dialog. For example:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5660e70">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5660e73">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5660e70 ">
                  <p style="margin-bottom:0;">Order Name</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d5660e73 ">
                  <p style="margin-bottom:0;">Test Decomp 100Gb</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5660e70 ">
                  <p style="margin-bottom:0;">Account</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d5660e73 ">
                  <p style="margin-bottom:0;">White, Carole</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5660e70 ">
                  <p style="margin-bottom:0;">Order Start Date</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d5660e73 ">
                  <p style="margin-bottom:0;">[today’s date]</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5660e70 ">
                  <p style="margin-bottom:0;">Price List</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d5660e73 ">
                  <p style="margin-bottom:0;">B2B Price List</p>
                </td>
              </tr>
            </tbody>
          </table>
4. Click Save.
5. In Actions, click Configure.
6. Add **Smart Cloud Storage** to the cart.
    
    ![The window to configure a cart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_prod_cart.png)
7. Add any one of the child products to the order, for example, Cloud Storage - 100GB.
8. In the cart header, click Decompose Order. The decomposition visualization page appears.
    
    ![The decomposition view, showing the link between a commercial product and its linked fulfillment request](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_prodclass_decompvisual.png)
    
    You may need to refresh your browser to see the decomposed order.
9. Create another new order and add either one of the other child products from the cloud storage bundle to the cart.
10. Decompose the order.

The same decomposition relationship decomposes the commercial order to the same fulfillment request as the previous order, despite different commercial products being added to the order. Notice the storage limit attribute should differ on the fulfillment request, depending on the selected child product. This was passed through from the commercial product using the product class with the decomposition relationship configured earlier.