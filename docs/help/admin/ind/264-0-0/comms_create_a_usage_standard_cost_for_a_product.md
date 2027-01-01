---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29f0fb1b263fa7c4d3316eb36f1c005182a74d18ff07c6da3bd4b7dbccecf990
title: Create a Usage Standard Cost for a Product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_a_usage_standard_cost_for_a_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_a_usage_standard_cost_for_a_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05435b8fd435a95103d336cecdd9dca89829de97f58f4768f2ef6c40689b04cb
description: You can create a usage standard cost and apply the usage cost to a product.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create a Usage Standard Cost for a Product

You can create a usage standard cost and apply the usage cost to a product.

To create a usage standard cost for a product:

1. Create a pricing element for the usage standard cost.
2. Apply the usage standard cost to a product.

## Create a Pricing Element for Usage Standard Cost

Create a pricing element for the usage cost.

1. From the App Launcher, search for **Vlocity Product Console** and open it.
2. Search for the price list for which you want to create usage standard cost and open it.
    
    The price list is displayed.
3. Click **Pricing Elements** on the left.
4. Click on the Costs tab.
    
    The pricing elements defined for the price list are displayed.
5. Click **New**. The Pricing Variable section is displayed on the right.
6. On the Charge Type field, select **Usage** from the dropdown list.
    
    ![Usage](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/screenshot_2020_02_20_at_2_56_17_pm.png)
7. Click **Search** and select a pricing variable.
8. Select **Usage Std Cost**.
9. Enter the required information:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Pricing Variable for Usage Standard Cost">
                <colgroup>
                  <col style="width:50%">
                  <col style="width:50%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d157364e193">
                      <p style="margin-bottom:0;">Required Fields</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d157364e199">
                      <p style="margin-bottom:0;">Description</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d157364e193 d157364e199 ">
                      <p style="margin-bottom:0;">General Properties</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d157364e193 ">
                      <p style="margin-bottom:0;">Name</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d157364e199 ">
                      <p style="margin-bottom:0;">Enter a price, for example, <kbd>0.423</kbd>.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d157364e193 ">
                      <p style="margin-bottom:0;">Code</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d157364e199 ">
                      <p style="margin-bottom:0;">Enter a code, for example, <kbd>0.423</kbd>.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d157364e193 ">
                      <p style="margin-bottom:0;">Display Text</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d157364e199 ">
                      <p style="margin-bottom:0;">Enter a display text, for example, <kbd>0.423</kbd>.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d157364e193 d157364e199 ">
                      <p style="margin-bottom:0;">Currency Value</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d157364e193 ">
                      <p style="margin-bottom:0;">Usage Unit of Measure</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d157364e199 ">
                      <p style="margin-bottom:0;">Select a unit of measure from the lookup dialog box, for example, <strong class="uicontrol">kWh</strong>.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d157364e193 ">
                      <p style="margin-bottom:0;">Amount</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d157364e199 ">
                      <p style="margin-bottom:0;">Enter the amount, for example, 0.423.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d157364e193 ">
                      <p style="margin-bottom:0;">Currency Code</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d157364e199 ">
                      <p style="margin-bottom:0;">Select a currency code. <strong class="uicontrol">USD</strong> is selected by default.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d157364e193 d157364e199 ">
                      <p style="margin-bottom:0;">Effectivity</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d157364e193 ">
                      <p style="margin-bottom:0;">Effectivity From</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d157364e199 ">
                      <p style="margin-bottom:0;">Select an effectivity date.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d157364e193 ">
                      <p style="margin-bottom:0;">Active</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d157364e199 ">
                      <p style="margin-bottom:0;">Select the checkbox.</p>
                    </td>

                  </tr>
                </tbody>
              </table>
10. Click **Save**.
11. Refresh the page for the new pricing element to display on the Costs tab. The new usage cost is displayed with its unit of measure, for example, 0.423 kWh.
    
    ![Costs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/screenshot_2020_02_20_at_3_31_47_pm.png)
12. Apply the Usage Standard Cost to a Product.

## Apply the Usage Standard Cost to a Product

After creating a pricing element, apply the usage standard cost to a product.

1. From the App Launcher, search for **Vlocity Product Console** and open it.
2. Search for the product to which you want to apply the usage standard cost and open it.
3. Click **Pricing** on the left.
4. Click on the Costs tab.
5. Click **New**.
    
    The Price List Entry section is displayed on the right.
6. On the **Price List** field, select the price list for which you configured the usage standard cost.
7. Enter a display text, for example, 0.423.
8. On the Charge Type field, select **Usage** from the dropdown list.
9. Click **Search** and select a pricing variable, for example, **Usage Std Cost**.
10. Select a pricing element, for example, 0.423.
    
    ![Pricing Variable](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/screenshot_2020_02_20_at_4_02_50_pm.png)
11. Select the **Active** checkbox.
12. Click **Save**.
    
    You have added a usage cost to the selected product.