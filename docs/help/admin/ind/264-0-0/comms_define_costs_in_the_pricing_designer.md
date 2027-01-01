---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ba7cdba22ac0e195d9831113718562d9a6089dbfce3f7a0f3f5a15299ad7a92
title: Define Costs in the Pricing Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_define_costs_in_the_pricing_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_define_costs_in_the_pricing_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24f42410c790961c4676bb688e6c048e46a355aeb3409a288da4ca9b9bca0e57
description: Similar to the way you define a price for a product, you can define costs for a product. Adjustments and overrides do not apply to costs.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Define Costs in the Pricing Designer

Similar to the way you define a price for a product, you can define costs for a product. Adjustments and overrides do not apply to costs.

Before You Begin

Before you configure costs, you must define pricing elements for the costs first. See [Creating a Pricing Element for Costs](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_pricing_element_for_costs_in_the_pricing_designer.htm&release=264.0.0&type=5 "A pricing element is the base element of a Price List. It can indicate a charge, cost, or adjustment to apply to a Product, Bundle, or Promotion. It consists of a pricing variable that identifies a one-time or recurring charge and a value for different currencies or loyalty points.").

The base price and virtual price fields do not apply to costs and are ignored at runtime.

1. From the App Launcher, click Vlocity Pricing Designer.
2. Click Price Lists from the navigation menu.
    
    ![Price Lists highlighted in the navigation menu for the Pricing Designer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/vpd_navmenu.png)
3. Click a price list from the **Price List Name** column.
4. Click the Costs tab.
5. Click the New Cost button.
6. Enter the following information in the **New Cost** panel. Fields marked with an asterisk are required.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d266747e114">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d266747e120">
                  <p style="margin-bottom:0;">Dedscription</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d266747e114 d266747e120 ">
                  <p style="margin-bottom:0;">General Properties</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d266747e114 ">
                  <p style="margin-bottom:0;">Product</p>
                </td>

                <td data-label="Dedscription" class="slds-cell-wrap" style="vertical-align:top;" headers="d266747e120 ">
                  <p style="margin-bottom:0;">Search for the product to which the new cost applies.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d266747e114 ">
                  <p style="margin-bottom:0;">Display Name</p>
                </td>

                <td data-label="Dedscription" class="slds-cell-wrap" style="vertical-align:top;" headers="d266747e120 ">
                  <p style="margin-bottom:0;">Type a display name for the product.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d266747e114 d266747e120 ">
                  <p style="margin-bottom:0;">Effective Date</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d266747e114 ">
                  <p style="margin-bottom:0;">Effective From</p>
                </td>

                <td data-label="Dedscription" class="slds-cell-wrap" style="vertical-align:top;" headers="d266747e120 ">
                  <p style="margin-bottom:0;">Enter the Effective From date and time for the cost. This is the date the cost becomes active. If you don't enter a date, the current date is set as the Effective Start Date. This field must have a set date.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d266747e114 ">
                  <p style="margin-bottom:0;">Effective To</p>
                </td>

                <td data-label="Dedscription" class="slds-cell-wrap" style="vertical-align:top;" headers="d266747e120 ">
                  <p style="margin-bottom:0;">Enter the Effective To date and time for the cost. This is optional. If you choose an <em>effective to</em> date, the cost doesn't apply after that date. The end date can be empty, or you can select a date. The <strong class="uicontrol">Effective To</strong> must be greater than or equal to <strong class="uicontrol">Effective From</strong>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d266747e114 ">
                  <p style="margin-bottom:0;">Active</p>
                </td>

                <td data-label="Dedscription" class="slds-cell-wrap" style="vertical-align:top;" headers="d266747e120 ">
                  <p style="margin-bottom:0;">Mark the costs as Active so it can be evaluated by the pricing service.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d266747e114 d266747e120 ">
                  <p style="margin-bottom:0;">Pricing Details</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d266747e114 ">
                  <p style="margin-bottom:0;">Charge Type</p>
                </td>

                <td data-label="Dedscription" class="slds-cell-wrap" style="vertical-align:top;" headers="d266747e120 ">
                  <p>Select a charge type:</p>
                  <ul>
                    <li>
                      <p>Recurring: If selected, set the <strong class="uicontrol">Recurring Frequency</strong>.</p>
                    </li>

                    <li>
                      <p>One-time</p>
                    </li>

                    <li>
                      <p>Usage: If selected, set the usage unit of measure (<strong class="uicontrol">Usage UOM</strong>).</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d266747e114 ">
                  <p style="margin-bottom:0;">Amount</p>
                </td>

                <td data-label="Dedscription" class="slds-cell-wrap" style="vertical-align:top;" headers="d266747e120 ">
                  <p style="margin-bottom:0;">Enter a numerical value.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d266747e114 ">
                  <p style="margin-bottom:0;">Currency</p>
                </td>

                <td data-label="Dedscription" class="slds-cell-wrap" style="vertical-align:top;" headers="d266747e120 ">
                  <p style="margin-bottom:0;">The default currency is set to USD.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d266747e114 ">
                  <p style="margin-bottom:0;">Recurring Frequency</p>
                </td>

                <td data-label="Dedscription" class="slds-cell-wrap" style="vertical-align:top;" headers="d266747e120 ">
                  <p style="margin-bottom:0;">Appears if you choose the recurring charge type. Select the frequency to find pricing variables that match the frequency to associate with the pricing element. Indicates the frequency of the recurring charge. The options are&nbsp;Daily,&nbsp;Weekly,&nbsp;Monthly,&nbsp;Yearly.</p>
                </td>

              </tr>
            </tbody>
          </table>
7. Click Done.