---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85653c9c31a0149fd340cb916d00833fbd2773db2e928fe99543547d43f93304
title: Create a Pricing Element Charge or Adjustment in the Pricing Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_a_pricing_element_charge_or_adjustment_in_the_pricing_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_a_pricing_element_charge_or_adjustment_in_the_pricing_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5a774bf834d0c0c28f267bb998ddf27f9751301032c2037acd29b4778515bd0
description: A pricing element has a one-to-one association with a pricing variable and defines the actual price or a reference to a pricing matrix which will be used to calculate the price during runtime. Pricing elements are reusable and can be attached to more than one product through the price list.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create a Pricing Element Charge or Adjustment in the Pricing Designer

A pricing element has a one-to-one association with a pricing variable and defines the actual price or a reference to a pricing matrix which will be used to calculate the price during runtime. Pricing elements are reusable and can be attached to more than one product through the price list.

This information is for the Vlocity Pricing Designer. For Vlocity Product Console, see [Create a Pricing Element Charge in the Product Console](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_pricing_element_charge_in_the_product_console.htm&type=5&language=en_US).

With a pricing variable, use pricing element charges to assign a base price or to override a base price. You can define the charge frequency, price or cost, effectivity, and currency.

With a pricing element adjustment, you can adjust the base price of any product contained in a product bundle or a promotion. You also use pricing element adjustments to manually adjust the price of a product in the cart.

1. From the App Launcher, click Vlocity Pricing Designer.
2. Click Price Lists from the navigation menu.
    
    ![Price Lists highlighted in the navigation menu for the Pricing Designer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/vpd_navmenu.png)
3. Click a price list from the Price List Name column.
4. Click the Pricing Elements tab.
5. Click the New Price Element button.
6. Enter the following information in the **New Price Element** panel. Fields marked with an asterisk are required.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d195675e105">
                  <p style="margin-bottom:0;">Field </p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d195675e111">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d195675e105 d195675e111 ">
                  <p style="margin-bottom:0;">General
                    Properties</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d195675e105 ">
                  <p style="margin-bottom:0;">Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d195675e111 ">
                  <p>Enter the name of the pricing element charge or
                    adjustment.</p>
                  <p>For charges, indicate the payment
                    type—currency symbol or points, the amount, and recurrence. For
                    example, for a one-time price of $10, the name could be&nbsp;$10 OT.
                    For a recurring price, the name could be&nbsp;$10
                    Monthly.</p>
                  <p style="margin-bottom:0;">For adjustments, indicate the currency or
                    percentage, the amount, the adjustment increase or decrease, and
                    the recurrence, if any. Examples: 20% off monthly,&nbsp;$10 off,&nbsp;5%
                    increase monthly.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d195675e105 ">
                  <p style="margin-bottom:0;">Code</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d195675e111 ">
                  <p>Enter a unique code to identify the pricing element charge.
                    Make sure there are no spaces or special characters. As a best
                    practice, use uppercase.</p>
                  <p>You can use the code to
                    summarize the charge or adjustment. Use ADJ as a prefix for
                    adjustments. Examples: </p>
                  <ul>
                    <li>
                      <p>OT-FREE (One Time Free)</p>
                    </li>

                    <li>
                      <p>LP-(PRICE)-RM (Recurring Monthly Loyalty Points)</p>
                    </li>

                    <li>
                      <p>ADJ-(PERCENTAGE)-OFF (One Time Adjustment
                        Percentage)</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d195675e105 d195675e111 ">
                  <p style="margin-bottom:0;">Effective
                    Date</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d195675e105 ">
                  <p style="margin-bottom:0;">Effective From</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d195675e111 ">
                  <p>Specify the date and time the pricing element becomes
                    available for use. </p>
                  <p>If you don't enter a date, the
                    current date is set as the Effective Start Date. This field must
                    have a set date.</p>
                  <p style="margin-bottom:0;">When you choose the date, the system
                    automatically populates the time with the current time. If the
                    pricing element doesn't have a beginning effective date that is
                    current, you can't use it, and it doesn't appear in the search
                    results for pricing elements when you create a price list
                    entry.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d195675e105 ">
                  <p style="margin-bottom:0;">Effective To</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d195675e111 ">
                  <p>The date and time the pricing element is no longer available
                    for use. </p>
                  <p>The end date can be empty, or you can select
                    a date. The <strong class="uicontrol">Effective End Date</strong> must be
                    greater than or equal to <strong class="uicontrol">Effective Start
                      Date</strong>.</p>
                  <p style="margin-bottom:0;">When you choose the date, the system
                    adds the current time. If you choose an effective until date, the
                    pricing element isn't available after that date.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d195675e105 ">
                  <p style="margin-bottom:0;">Adjustment</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d195675e111 ">
                  <p style="margin-bottom:0;">Select whether an adjustment is applied. The adjustment is
                    an absolute amount or a percentage. Selecting
                    <strong class="uicontrol">Adjustment</strong> displays the
                    <strong class="uicontrol">Adjustment Method</strong> field.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d195675e105 d195675e111 ">
                  <p style="margin-bottom:0;">Pricing
                    Details</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d195675e105 ">
                  <p style="margin-bottom:0;">Charge Type</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d195675e111 ">
                  <p>Select a charge type:</p><a name="comms_create_a_pricing_element_charge_or_adjustment_in_the_pricing_designer__uuid-947982a3-d314-9924-db64-9912d57d3e29_itemizedlist-idm63246998191482"><!-- --></a>
                  <ul id="comms_create_a_pricing_element_charge_or_adjustment_in_the_pricing_designer__uuid-947982a3-d314-9924-db64-9912d57d3e29_itemizedlist-idm63246998191482">
                    <li>
                      <p>Recurring: If selected, set the <strong class="uicontrol">Recurring
                          Frequency</strong>.</p>
                    </li>

                    <li>
                      <p>One-time</p>
                    </li>

                    <li>
                      <p>Usage: If selected, set the usage unit of measure
                        (<strong class="uicontrol">Usage UOM</strong>).</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d195675e105 ">
                  <p style="margin-bottom:0;">Type</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d195675e111 ">
                  <p>Find a pricing variable to designate whether the charge is a
                    price charged to the customer or a cost for the company. The
                    options are&nbsp;Price and Cost.</p>
                  <p style="margin-bottom:0;">Select Price.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d195675e105 ">
                  <p style="margin-bottom:0;">Sub Type</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d195675e111 ">
                  <p>Select a subtype:</p><a name="comms_create_a_pricing_element_charge_or_adjustment_in_the_pricing_designer__uuid-947982a3-d314-9924-db64-9912d57d3e29_itemizedlist-idm63246998358162"><!-- --></a>
                  <ul id="comms_create_a_pricing_element_charge_or_adjustment_in_the_pricing_designer__uuid-947982a3-d314-9924-db64-9912d57d3e29_itemizedlist-idm63246998358162">
                    <li>
                      <p>Standard</p>
                    </li>

                    <li>
                      <p>Fee</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d195675e105 ">
                  <p style="margin-bottom:0;">Amount</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d195675e111 ">
                  <p style="margin-bottom:0;">Enter a numerical value.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d195675e105 ">
                  <p style="margin-bottom:0;">Currency</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d195675e111 ">
                  <p style="margin-bottom:0;">Set the type of currency. The default currency is set to
                    USD.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d195675e105 ">
                  <p style="margin-bottom:0;">Adjustment Method</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d195675e111 ">
                  <p style="margin-bottom:0;">Appears if you select Adjustment. Choose an absolute amount
                    or a percentage.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d195675e105 ">
                  <p style="margin-bottom:0;">Recurring Frequency</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d195675e111 ">
                  <p style="margin-bottom:0;">Appears if you choose the recurring charge type. Select the
                    frequency to find pricing variables that match the frequency to
                    associate with the pricing element. Indicates the frequency of the
                    recurring charge. The options
                    are&nbsp;Daily,&nbsp;Weekly,&nbsp;Monthly,&nbsp;Yearly.</p>
                </td>

              </tr>
            </tbody>
          </table>
7. Click Done.