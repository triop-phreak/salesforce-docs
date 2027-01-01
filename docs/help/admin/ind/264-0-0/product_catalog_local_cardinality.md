---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54273ff43b7f75e01f79afc1d5bde48cdfbeeefb58dc7b24400089f7ea16f533
title: Manage Local Cardinality
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_local_cardinality.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_local_cardinality.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64274451b9cedb9618ebbb0442cfc43161548327670c95052ed0f03d2e7ed0d1
description: Use local cardinality to define if a product component or products based on a product classification are required, are included in the bundle by default, whether their quantities can be changed, and what the minimum and maximum quantities are.
products:
  - Revenue Cloud
release: "264"
---
# Manage Local Cardinality

Use local cardinality to define if a product component or products based on a product classification are required, are included in the bundle by default, whether their quantities can be changed, and what the minimum and maximum quantities are.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

Here are the available cardinality fields:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d159109e63">Cardinality Fields</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d159109e66">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Cardinality Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d159109e63 ">Require this component</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d159109e66 ">Select if the product component is a required component in the product bundle.
            Deselect if the product component is an optional component in the product bundle. If
            Require this component is selected, ensure that you select <strong class="uicontrol">Include
              component by default</strong>. Ensure that Require this component is deselected
            for a product classification components.</td>

        </tr>
        <tr class="">
          <td data-label="Cardinality Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d159109e63 ">Include component by default</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d159109e66 ">Select if the product component is included in the product bundle by default.
            Deselect if the product component isn’t included in the product bundle by default. You
            must select this field if the product component is a required component. Ensure that
            Include component by default is deselected for product classification
            components.</td>

        </tr>
        <tr class="">
          <td data-label="Cardinality Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d159109e63 ">Allow quantity changes</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d159109e66 ">
            <p>Select if users can edit the product quantity at run time. </p>
            <ul>
              <li>If Allow Quantity Changes is deselected, you can’t enter a minimum quantity and
                maximum quantity.</li>

              <li>If the Price includes component field in the product related component record is
                selected, then you must deselect Allow quantity changes.</li>

            </ul>
            <div>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> If the product's <strong class="uicontrol">Quantity Scaling Method</strong> is
                    set to <strong class="uicontrol">Proportional</strong>, selecting this checkbox makes the
                    quantity editable, but only when configuring the product in the configurator. Once
                    added to a quote, the quantity field is locked (read-only) in the sales
                    transaction line editor. This happens because the line editor displays the final
                    multiplied quantity stored on the quote line item, rather than the editable
                    per-parent unit quantity.</div>
                </div>
              </div>
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Cardinality Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d159109e63 ">Price Includes Component</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d159109e66 ">Select when the price of the product bundle includes the price of the component.
            You can’t change component quantities when you select Price Includes
            Component.</td>

        </tr>
        <tr class="">
          <td data-label="Cardinality Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d159109e63 ">Quantity Scaling Method</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d159109e66 ">
            <p>Defines how the child product quantity changes as the quantity of the parent
              product changes in the runtime cart. This field can have these values:</p>
            <ul>
              <li>None: To change the quantity values of the child product in the run time
                irrespective of the quantity of the parent product, select <strong class="uicontrol">Allow
                  Quantity Changes</strong>. Deselect <strong class="uicontrol">Allow Quantity
                  Changes</strong> to restrict changes to the quantity values of the child
                product in the run time irrespective of the quantity of the parent product. </li>
              <li>Constant: <ul>
                  <li>The quantity of the child product in the runtime cart remains constant
                    irrespective of the changes to the parent product quantity when the Quantity
                    Scaling Method is set to Constant. You can’t change the child product quantity
                    in runtime. The child product quantity value remains what was defined in
                    design time in Product Catalog Management.</li>
                  <li>You must deselect Allow Quantity Changes when the Quantity Scaling Model is
                    set to Constant.</li>
                </ul>
              </li>
            </ul>
            <ul>
              <li>Proportional:</li>
              <li>
                <ul>
                  <li>This is the default value for the Quantity Scaling Method when Allow
                    Quantity Changes isn’t selected in the Specify Component Details window. The
                    Quantity Scaling Method is set to None when the Allow Quantity Changes is
                    selected in the Specify Component Details window.</li>
                  <li>When the Quantity Scaling Method is set to Proportional, the quantity of the
                    child product in the runtime cart changes in proportion to the changes to the
                    parent product quantity. For example, if the parent product quantity is A and
                    the child product quantity is B, then the runtime cart has A number of parent
                    products, but A multiplied by B number of child products.</li>
                </ul>
              </li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Cardinality Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d159109e63 ">Min Quantity</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d159109e66 ">The minimum number of product components or products based on a product
            classification in the bundle.</td>

        </tr>
        <tr class="">
          <td data-label="Cardinality Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d159109e63 ">Max Quantity</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d159109e66 ">The maximum number of product components or products based on a product
            classification in the bundle. </td>

        </tr>
        <tr class="">
          <td data-label="Cardinality Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d159109e63 ">Quantity</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d159109e66 ">The default number of product components or products based on a product
            classification in the bundle.</td>

        </tr>
      </tbody>
    </table>

- **[Edit Local Cardinality](https://help.salesforce.com/s/articleView?id=ind.product_catalog_edit_local_cardinality.htm&release=264.0.0&type=5)**  
    To define the default, minimum, and maximum quantity of a product that’s permissible in the product bundle, edit the local cardinality of the product component and the product classification component.
- **[Override Local Cardinality](https://help.salesforce.com/s/articleView?id=ind.product_catalog_override_local_cardinality.htm&release=264.0.0&type=5)**  
    You can override the cardinality of product components and product classification components that are at the second level and beyond in the product hierarchy. When you override the local cardinality, you update the product component or product classification component cardinality while maintaining a record of the original local cardinality. You can revert to the original cardinality by restoring the default cardinality.