---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c357a6824585570bc87fbddae7b58e93223ecb0ca76d22572192b4a2188da346
title: Create a Pricing Element for Usage Pricing Charges
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_a_pricing_element_for_usage_pricing_charges.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_a_pricing_element_for_usage_pricing_charges.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb9cab0dbc77f47d44a7b83ab32c641683c4694375af92ba661d35aeb5bf3a5a
description: You can create a pricing element for usage pricing charges which you can then apply to a product.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create a Pricing Element for Usage Pricing Charges

You can create a pricing element for usage pricing charges which you can then apply to a product.

1. From the App Launcher, open Vlocity Product Console.
2. Search for the Price List for which you want to configure usage pricing and open it, for example, **B2B**.
    
    The price list is displayed.
3. Click the **Pricing Elements** facet on the left.
    
    The Charges tab displays the pricing elements that are defined for the price list.
4. Click **New**.
    
    The Pricing Variable section opens on the right.
5. In the Charge Type field, select **Usage** from the drop-down list.
6. Click **Search**.
7. Select a pricing variable, for example, **Usage Std Price**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    The **Usage** pricing variable option is no longer available starting with the Winter '20 release. Use the **Usage Std Price** option instead.
8. Enter the required information.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Pricing Variable for Usage Pricing Charge">
              <colgroup>
                <col>
                <col>
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80698e142">
                    <p style="margin-bottom:0;">Required Fields</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80698e148">
                    <p style="margin-bottom:0;">Description</p>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e142 ">
                    <p style="margin-bottom:0;">Name</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e148 ">
                    <p style="margin-bottom:0;">Enter a name for the usage pricing charge, for example, <kbd>$0.13/kWh</kbd>.</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e142 ">
                    <p style="margin-bottom:0;">Code</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e148 ">
                    <p style="margin-bottom:0;">Enter a code for the usage pricing charge, for example, <kbd>U-0.13</kbd>.</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e142 ">
                    <p style="margin-bottom:0;">Display Text</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e148 ">
                    <p style="margin-bottom:0;">Enter a display text, for example, <kbd>$0.13kWh</kbd>.</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e142 ">
                    <p style="margin-bottom:0;">Help Text</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e148 ">
                    <p style="margin-bottom:0;">Enter a brief help text, for example, <kbd>Usage pricing charge</kbd>.</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e142 ">
                    <p style="margin-bottom:0;">Usage Unit of Measure</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e148 ">
                    <p style="margin-bottom:0;">Search and find the unit of measure that applies to your business, for example, <kbd>kWh</kbd>.</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e142 ">
                    <p style="margin-bottom:0;">Amount</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e148 ">
                    <p style="margin-bottom:0;">Enter the amount for the charge, for example, <kbd>$0.13</kbd>.</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e142 ">
                    <p style="margin-bottom:0;">Effective From</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e148 ">
                    <p style="margin-bottom:0;">Enter the date from which this pricing is effective.</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e142 ">
                    <p style="margin-bottom:0;">Active</p>
                  </td>

                  <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e148 ">
                    <p style="margin-bottom:0;">Select the checkbox to activate the usage pricing charge.</p>
                  </td>

                </tr>
              </tbody>
            </table>
9. Click **Save**.
    
    The usage pricing charge is added to the Pricing Elements list of the selected price list. To create usage pricing for costs, select the Costs tab, and follow steps 1 through 10. After you configure the pricing element for charges and costs, you can use it in price list entries.
10. Apply Pricing Elements to a Product for Usage Pricing.

## Apply Pricing Elements to a Product for Usage Pricing

After creating a pricing element, you can apply it to a product or price list entry.

1. From the App Launcher, search for **Vlocity Product Console** and open it.
2. Search for the product to which you want to apply the pricing element and open it.
    
    The Product General Properties page is displayed.
3. Click the **Pricing** facet on the left.
4. Click **New** on the Charges tab.
5. Enter the required information.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Fields">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80698e416">
                      <p style="margin-bottom:0;">Required Fields</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80698e422">
                      <p style="margin-bottom:0;">Description</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e416 ">
                      <p style="margin-bottom:0;">Price List</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e422 ">
                      <p style="margin-bottom:0;">Search for and select a price list for which you configured
                        the usage pricing, for example,
                        <kbd>B2B</kbd>.
                      </p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e416 ">
                      <p style="margin-bottom:0;">Display Text</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e422 ">
                      <p style="margin-bottom:0;">Enter the display text for example,
                        <kbd>$0.13/kWh</kbd>.
                      </p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e416 ">
                      <p style="margin-bottom:0;">Charge Type</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e422 ">
                      <p style="margin-bottom:0;">Select a charge type pricing variable, for example,
                        <strong class="uicontrol">Usage</strong>. Click <strong class="uicontrol">Search</strong>
                        and select <strong class="uicontrol">Usage Std Price</strong>.
                      </p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e416 ">
                      <p style="margin-bottom:0;">Pricing Element</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e422 ">
                      <p style="margin-bottom:0;">Select the pricing element you created for the usage pricing
                        charge, for example, <kbd>$0.13/kWh</kbd>.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e416 ">
                      <p style="margin-bottom:0;">Effective From</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e422 ">
                      <p style="margin-bottom:0;">Enter the date from which this pricing is
                        effective.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e416 ">
                      <p style="margin-bottom:0;">Active</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80698e422 ">
                      <p style="margin-bottom:0;">Select the checkbox to activate the Price List Entry for the
                        product.</p>
                    </td>

                  </tr>
                </tbody>
              </table>
6. Click **Save**.