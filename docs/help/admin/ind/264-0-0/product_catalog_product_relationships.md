---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2910cba2e73af542d47774a378a15bb1739ab0bca635d5b081e7ffbddcda02d
title: Product Relationship Management in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_product_relationships.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_relationships.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0add28a6b2df69cac6ae8df87c0d1b8388cb3f7ac98533b4ae8f91fe2fa017f
description: Bundle products consist of components such as groups, products, and product classifications. These components are related to each other through product relationships.
products:
  - Revenue Cloud
release: "264"
---
# Product Relationship Management in Revenue Cloud

Bundle products consist of components such as groups, products, and product classifications. These components are related to each other through product relationships.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

The first product in a product hierarchy is the root product (1). All components added to the root product are its children (2).

A root product can have multiple root groups or multiple products as its immediate level-one child components. A root group can have either multiple child groups, or multiple products, or a single product classification component as its immediate child component.

![The root product and its child components in the Structure tab of a product](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_root_product_and_child_components.png)

You define a Product Relationship Type when you add a product or a product classification component to a bundle.

## Specify Component Detail Fields

![Select Bundle to Bundle Component Relationship under Product Relationship Type](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_product_relationship_type_bundle_to_bundle.png)

 
| Field | Description |
| --- | --- |
| Child Product | The name of the child product that you add to the bundle. This field is empty when you add a product classification to a group. |
| Child Product Classification | The name of the product classification that you add to a group. This field is empty when you add products to a group. |
| Sequence | The display order of the product in the run-time cart |
| Quantity | The default quantity of the product or products based on the product classification in the run-time cart |
| Product Relationship Type | When you add a product, the product relationship type is Bundle to Bundle Component Relationship. When you add a product classification, the product relationship type is Bundle to Product Classification Component Relationship |
| Group | The group under which you add the product or product classification |
| Require this component | To make the product a required component in the bundle, select **Require this component**. Ensure that Require this component is deselected for product classification components. |
| Include component by default | To include the product in the bundle by default, select **Include component by default**. Ensure that Include component by default is deselected for product classification components. |
| Allow Quantity Changes | To allow users to change product quantities during run time, select **Allow quantity changes**. If Allow Quantity Changes is deselected, you can’t enter a minimum and maximum quantity |
| Min Quantity | The minimum number of products that you can select in the bundle at run time |
| Max Quantity | The maximum number of products that you can select in the bundle at run time |

## Additional Product-Related Component Fields

To edit the product relationship, click the product tile from the Structure tab and click **Edit Relationship** under the Relationship tab in the right pane.

![Edit Relationship from the Structure tab of a product](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_edit_relationship.png)

![Edit Product Component Relationship window with the minimum quantity, maximum quantity, Allow quantity changes, and Price includes components fields highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_edit_prc.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:75%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d194740e259">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d194740e262">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d194740e259 ">Component Selling Model</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194740e262 ">
              <ul>
                <li>Don’t select a component selling model for products added under a new static
                  bundle. The parent selling model for these products must be none. </li>

                <li>Don’t select a component selling model for configurable bundles.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d194740e259 ">Quantity Scaling Method</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194740e262 ">
              <p>Defines how the child product quantity changes as the quantity of the parent
                product changes in the runtime cart. This field can have these values:</p>
              <ul>
                <li>None: Select Allow Quantity Changes to change the quantity values of the child
                  product in the run time, irrespective of the quantity of the parent product.
                  Deselect Allow Quantity Changes to restrict changes to the quantity values of
                  the child product in the run time irrespective of the quantity of the parent
                  product. </li>

                <li>Constant: <ul>
                    <li>The quantity of the child product in the runtime cart remains constant
                      irrespective of the changes to the parent product quantity when the Quantity
                      Scaling Method is set to Constant. You can’t change the child product
                      quantity in the runtime. The child product quantity value remains what was
                      defined in the design time in Product Catalog Management.</li>

                    <li>You must deselect Allow Quantity Changes when the Quantity Scaling Model
                      is set to Constant.</li>

                  </ul>
                </li>

              </ul>
              <ul>
                <li>Proportional:</li>

                <li>
                  <ul>
                    <li>This is the default value for the Quantity Scaling Method when you don’t
                      select Allow Quantity Changes in the <strong class="uicontrol">Specify Component
                        Details</strong> window. The Quantity Scaling Method is set to None
                      when you select Allow Quantity Changes in the <strong class="uicontrol">Specify Component
                        Details</strong> window.</li>

                    <li>When the Quantity Scaling Method is set to Proportional, the quantity of
                      the child product in the runtime cart changes in proportion to the changes
                      to the parent product quantity. For instance, if the parent product quantity
                      is A and the child product quantity is B, then the runtime cart has A number
                      of parent products, but A multiplied by B number of child products.</li>

                  </ul>

                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d194740e259 ">Quote Visibility</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194740e262 ">
              <p>The value in this field controls whether a child product is shown in
                Transaction Line Editor, quote documents, both, or neither:</p>
              <ul>
                <li>Always: To show the child product in both Transaction Line Editor and quote
                  documents.</li>

                <li>Never: To hide the child product in both Transaction Line Editor and quote
                  documents.</li>

                <li>Transaction Line Editor Only</li>

                <li>Quote Document Only</li>

              </ul>
              <p>If you don’t select a value, child products appear in quotes and quote
                documents.</p>
              <p style="margin-bottom:0;">If you hide a bundled product, its child products are also
                hidden. If you show a bundled product, its child products are shown based on their
                individual visibility settings.</p>
            </td>

          </tr>
        </tbody>
      </table>

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_warning.png)

Warning

- When the Quantity Scaling Method is Constant or Default, child product quantities are read-only in the runtime cart, even for legacy products where Allow Quantity Changes is selected. To enable edits, change the scaling method to None or Proportional.
- When the Quantity Scaling Method is Proportional and Allow Quantity Changes is enabled, child product quantities are editable only in the configurator during new sales. The quantity field is read-only in the sales transaction line editor because it displays the final calculated quantity stored on the quote line item, not the editable per-parent unit quantity.
- When the Quantity Scaling Method is Proportional and Allow Quantity Changes is enabled, child product quantities are read-only in the configurator during Amend, Renew, or Cancel transactions. The original parent-to-child ratio remains fixed throughout the asset lifecycle. To adjust the child product quantity, change the parent product's quantity instead. The child quantity updates proportionally.