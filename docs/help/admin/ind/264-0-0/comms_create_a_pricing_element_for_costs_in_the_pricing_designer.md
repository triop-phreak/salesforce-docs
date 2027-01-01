---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae1ae00bb8a2daa8802f82ea9ea020ac89a674dfdafe7f5c42d9c70b83f6d335
title: Create a Pricing Element for Costs in the Pricing Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_a_pricing_element_for_costs_in_the_pricing_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_a_pricing_element_for_costs_in_the_pricing_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 012a2b13471bdc2ced7b53f4beb44ed8dab6d0110ef5c903da8a61513b36fbcd
description: A pricing element is the base element of a Price List. It can indicate a charge, cost, or adjustment to apply to a Product, Bundle, or Promotion. It consists of a pricing variable that identifies a one-time or recurring charge and a value for different currencies or loyalty points.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create a Pricing Element for Costs in the Pricing Designer

A pricing element is the base element of a Price List. It can indicate a charge, cost, or adjustment to apply to a Product, Bundle, or Promotion. It consists of a pricing variable that identifies a one-time or recurring charge and a value for different currencies or loyalty points.

Before you can assign costs to a product, you must first create a price list with pricing elements related to costs. You must create a pricing variable to assign to the cost. Cost can be a one-time standard cost or a recurring cost.

1. From the App Launcher, click Vlocity Pricing Designer.
2. Click Price Lists from the navigation menu.
    
    ![Price Lists highlighted in the navigation menu for the Pricing Designer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/vpd_navmenu.png)
3. Click a price list from the **Price List Name** column.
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61779e98">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61779e104">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d61779e98 d61779e104 ">
                  <p style="margin-bottom:0;">General
                    Properties</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61779e98 ">
                  <p style="margin-bottom:0;">Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61779e104 ">
                  <p style="margin-bottom:0;">Enter the name of the cost.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61779e98 ">
                  <p style="margin-bottom:0;">Code</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61779e104 ">
                  <p style="margin-bottom:0;">Enter a unique code for the cost.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d61779e98 d61779e104 ">
                  <p style="margin-bottom:0;">Effective
                    Date</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61779e98 ">
                  <p style="margin-bottom:0;">Effective From</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61779e104 ">
                  <p style="margin-bottom:0;">Enter the Effective From date and time for the cost. This is
                    the date the cost becomes active.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61779e98 ">
                  <p style="margin-bottom:0;">Effective To</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61779e104 ">
                  <p style="margin-bottom:0;">Enter the Effective To date and time for the cost. This is
                    optional. If you choose an <em>effective to</em> date,
                    the cost will not apply after that date.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61779e98 ">
                  <p style="margin-bottom:0;">Active</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61779e104 ">
                  <p style="margin-bottom:0;">Click <strong class="uicontrol">Active</strong> to activate the
                    cost.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d61779e98 d61779e104 ">
                  <p style="margin-bottom:0;">Pricing
                    Details</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61779e98 ">
                  <p style="margin-bottom:0;">Charge Type</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61779e104 ">
                  <p>Select a charge type:</p>
                  <ul>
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
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61779e98 ">
                  <p style="margin-bottom:0;">Type</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61779e104 ">
                  <p style="margin-bottom:0;">Select Cost.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61779e98 ">
                  <p style="margin-bottom:0;">Sub Type</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61779e104 ">
                  <p>Select a subtype:</p>
                  <ul>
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
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61779e98 ">
                  <p style="margin-bottom:0;">Amount</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61779e104 ">
                  <p style="margin-bottom:0;">Enter a numerical value.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61779e98 ">
                  <p style="margin-bottom:0;">Currency</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61779e104 ">
                  <p style="margin-bottom:0;">Select the currency. The default currency is set to
                    USD.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d61779e98 ">
                  <p style="margin-bottom:0;">Recurring Frequency</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61779e104 ">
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