---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a6df7b4a8803533b04490cd69b96901512b814e692b1161351e1f91671b098b
title: Adjust or Override a Product's Price in a Promotion in the Pricing Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_adjust_or_override_a_product_s_price_in_a_promotion_in_the_pricing_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_adjust_or_override_a_product_s_price_in_a_promotion_in_the_pricing_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c3d86be40d84d81a0d912e75f009f5fd0c3c461d85048c5ae2f3cd88d33d067
description: You can select a product in the structure and add a pricing adjustment or override to it. Pricing adjustments or overrides to a product in a promotion are defined within the context of the bundle for the parent product.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Adjust or Override a Product's Price in a Promotion in the Pricing Designer

You can select a product in the structure and add a pricing adjustment or override to it. Pricing adjustments or overrides to a product in a promotion are defined within the context of the bundle for the parent product.

This information is for the Vlocity Pricing Designer. For Vlocity Product Console, see [Product Price Changes in a Promotion](https://help.salesforce.com/s/articleView?id=ind.comms_product_price_changes_in_a_promotion.htm&release=264.0.0&type=5 "When you create a promotion, you can change the price of a child product with an adjustment or an override.").

1. From the App Launcher, click Vlocity Pricing Designer.
2. Click Promotions from the navigation menu.
    
    ![The Promotions​​ item in the Pricing Designer navigation menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/vpd_definepromo.png)
3. Click a promotion from the **Name** column.
4. Click a product.
5. In the panel on the right, scroll down to **Pricing Adjustments**. Click > to see any existing adjustments or overrides.
6. Click + to add a pricing adjustment.
7. Enter the following information in the **New Price Adjustment** panel. Fields marked with an asterisk are required.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d174415e114">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d174415e120">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d174415e114 ">
                  <p style="margin-bottom:0;">Type</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d174415e120 ">
                  <p>Select the type of promotion:</p>
                  <ul>
                    <li>
                      <p><em>Adjustment</em> - When you create an
                        adjustment to a product's price in a promotion, you are
                        creating a cost that adjusts the product's base price in the
                        context of the promotion.</p>
                    </li>

                    <li>
                      <p><em>Override</em> - When you create an
                        override to a product's price in a promotion, the base price
                        is replaced with the override price. No calculation with the
                        base price is necessary. </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d174415e114 ">
                  <p style="margin-bottom:0;">Display Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d174415e120 ">
                  <p style="margin-bottom:0;">Enter the name of the adjustment or override. This name is
                    shown in the cart.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d174415e114 d174415e120 ">
                  <p style="margin-bottom:0;">Effective
                    Date</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d174415e114 ">
                  <p style="margin-bottom:0;">From</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d174415e120 ">
                  <p style="margin-bottom:0;">Specify the date and time the adjustment or override becomes
                    available for use. When you choose the date, the system
                    automatically populates the time with the current time. If the
                    price does not have a beginning effective date that is current,
                    you will not be able to use the adjustment or override and no
                    adjustment or override appears in the cart.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d174415e114 ">
                  <p style="margin-bottom:0;">To</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d174415e120 ">
                  <p style="margin-bottom:0;">Specify the date and time the adjustment or override for the
                    product is no longer available for use. When you choose the date,
                    the system adds the current time.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d174415e114 d174415e120 ">
                  <p style="margin-bottom:0;">Pricing
                    Detail</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d174415e114 ">
                  <p style="margin-bottom:0;">Charge Type</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d174415e120 ">
                  <p>Select a charge type:</p>
                  <ul>
                    <li>
                      <p>Recurring: If selected, set the <strong class="uicontrol">Recurring
                          Frequency</strong>.</p>
                    </li>

                    <li>
                      <p>One-time</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d174415e114 ">
                  <p style="margin-bottom:0;">Amount</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d174415e120 ">
                  <p style="margin-bottom:0;">Enter a numerical value.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d174415e114 ">
                  <p style="margin-bottom:0;">Currency</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d174415e120 ">
                  <p style="margin-bottom:0;">Set the type of currency. The default currency is set to
                    USD.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d174415e114 ">
                  <p style="margin-bottom:0;">Adjustment Method</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d174415e120 ">
                  <p style="margin-bottom:0;">Choose an absolute amount or a percentage.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d174415e114 d174415e120 ">
                  <p style="margin-bottom:0;">Add
                    Timing</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d174415e114 ">
                  <p style="margin-bottom:0;">Duration</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d174415e120 ">
                  <p style="margin-bottom:0;">Specify a numerical amount for the duration of the pricing
                    adjustment or override. </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d174415e114 ">
                  <p style="margin-bottom:0;">Duration UOM</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d174415e120 ">
                  <p>Specify the unit of time for the duration of the pricing
                    adjustment or override:</p>
                  <ul>
                    <li>
                      <p>Day</p>
                    </li>

                    <li>
                      <p>Week</p>
                    </li>

                    <li>
                      <p>Month</p>
                    </li>

                    <li>
                      <p>Year</p>
                    </li>

                    <li>
                      <p>Quarter</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d174415e114 ">
                  <p style="margin-bottom:0;">Starting on</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d174415e120 ">
                  <p>Click a time on which the pricing adjustment or override
                    starts:</p>
                  <ul>
                    <li>
                      <p>Purchase Date</p>
                    </li>

                    <li>
                      <p>Cycle Start Date</p>
                    </li>

                    <li>
                      <p>First Day of Month</p>
                    </li>

                    <li>
                      <p>Activation Start</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d174415e114 ">
                  <p style="margin-bottom:0;">Until</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d174415e120 ">
                  <p>Specify the event on which the pricing adjustment or
                    override ends:</p>
                  <ul>
                    <li>
                      <p>End of Plan Duration</p>
                    </li>

                    <li>
                      <p>Cycle End Date</p>
                    </li>

                    <li>
                      <p>Set by Order Management</p>
                    </li>

                    <li>
                      <p>Last Day of Month</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d174415e114 d174415e120 ">
                  <p style="margin-bottom:0;">Add
                    Delay</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d174415e114 ">
                  <p style="margin-bottom:0;">Delay</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d174415e120 ">
                  <p style="margin-bottom:0;">If Add timing is enabled, click to add a delay to when the
                    pricing adjustment or override starts.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d174415e114 ">
                  <p style="margin-bottom:0;">Delay UOM</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d174415e120 ">
                  <p>Specify the unit of time for the delay of the pricing
                    adjustment or override:</p>
                  <ul>
                    <li>
                      <p>Day</p>
                    </li>

                    <li>
                      <p>Week</p>
                    </li>

                    <li>
                      <p>Month</p>
                    </li>

                    <li>
                      <p>Year</p>
                    </li>

                    <li>
                      <p>Quarter</p>
                    </li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
8. Click Done.