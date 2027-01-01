---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba9eb76b872ef539a3a12d2cfad0b318752dbdf6468f6a4c3dc2366cd82013bb
title: Create a Time Policy for a Product's Price in the Pricing Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_a_time_policy_for_a_product_s_price_in_the_pricing_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_a_time_policy_for_a_product_s_price_in_the_pricing_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c25eacbf0d8cfc376a85b44b0e5a649f4927935231205f2d2803bdb9750535ec
description: A time policy indicates when the pricing starts and stops being applied. You can set a time policy for a base price, adjustment, or override.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create a Time Policy for a Product's Price in the Pricing Designer

A time policy indicates when the pricing starts and stops being applied. You can set a time policy for a base price, adjustment, or override.

For example, you can determine that the pricing starts at the beginning of the month or cycle, or when the product is purchased. In the same way, you can set the pricing to end the last day of the month or at the end of the cycle.

For the dates to be correctly calculated, a time policy must have a corresponding time plan.

You can assign a time policy to the following components:

- Base price.
- An adjustment to a recurring base price in a product bundle or promotion.
- An override of a recurring base price in a product bundle or promotion.

To create a time policy to use when creating a price list entry for a product:

1. From the App Launcher, click Vlocity Pricing Designer.
2. Click Time Policy from the navigation menu.
    
    ![Time Policy highlighted in the navigation menu for Pricing Designer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/vpd_navmenutpolicy.png)
3. Click New.
4. Enter the following information in the **New Time Policy** dialog. Fields marked with an asterisk are required.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142016e112">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142016e118">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d142016e112 d142016e118 ">
                  <p style="margin-bottom:0;">General
                    Information</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142016e112 ">
                  <p style="margin-bottom:0;">Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142016e118 ">
                  <p style="margin-bottom:0;">Enter the time policy name. Indicate when the time policy
                    starts and ends, for
                    example,&nbsp;<kbd>TPOL-ACTSTART-ENDPLAN</kbd>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142016e112 ">
                  <p style="margin-bottom:0;">Description</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142016e118 ">
                  <p style="margin-bottom:0;">Enter a description for the policy, such
                    as&nbsp;<kbd>Activation to end of plan</kbd>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142016e112 ">
                  <p style="margin-bottom:0;">Start Time Policy</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142016e118 ">
                  <p>Determine the method to calculate the start date for the
                    record.</p>
                  <p>Options include:</p>
                  <ul>
                    <li>
                      <p><strong class="uicontrol">Purchase Date</strong>: Typically, the date on
                        which the customer submits payment and signs the
                        agreement.</p>
                    </li>

                    <li>
                      <p><strong class="uicontrol">Cycle Start Date</strong>: The same as Purchase
                        Date. This can be overridden.</p>
                    </li>

                    <li>
                      <p><strong class="uicontrol">First Day of Month</strong>: First day of the
                        month.</p>
                    </li>

                    <li>
                      <p><strong class="uicontrol">Activation Start</strong>: Reserved for future
                        use</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142016e112 ">
                  <p style="margin-bottom:0;">End Time Policy</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142016e118 ">
                  <p>Determine the method used to calculate the end date for the
                    record.</p>
                  <p>Options include:</p>
                  <ul>
                    <li>
                      <p>End of Plan Duration: The end date equals the start date
                        plus the duration defined in the time plan.</p>
                    </li>

                    <li>
                      <p>Cycle End Date: The same as End of Plan Duration. This can
                        be overridden.</p>
                      <p>For example, if the start date is March 15 and the duration
                        is six months, the policy ends on September 30.</p>
                    </li>

                    <li>
                      <p>Set by Order Management: Reserved for future use.</p>
                    </li>

                    <li>
                      <p>Last Day of Month: The end date equals the start date, plus
                        the duration defined in the time plan, plus any additional days
                        required to move the result to the end of the corresponding
                        month.</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d142016e112 d142016e118 ">
                  <p style="margin-bottom:0;">Proratable</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142016e112 ">
                  <p style="margin-bottom:0;">Start Is Proratable</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142016e118 ">
                  <p style="margin-bottom:0;">For future use.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142016e112 ">
                  <p style="margin-bottom:0;">End Is Proratable</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142016e118 ">
                  <p style="margin-bottom:0;">For future use.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d142016e112 d142016e118 ">
                  <p style="margin-bottom:0;">Delay</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142016e112 ">
                  <p style="margin-bottom:0;">Start Time Delayed</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142016e118 ">
                  <p style="margin-bottom:0;">Enable this check box if you want to delay the start of the
                    time policy.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142016e112 ">
                  <p style="margin-bottom:0;">Delay Offset</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142016e118 ">
                  <p style="margin-bottom:0;">Specify a numerical amount by which you want to delay the time
                    policy.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142016e112 ">
                  <p style="margin-bottom:0;">Delay Offset Unit of Measure</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142016e118 ">
                  <p>Select the unit of time for the delay:</p>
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

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d142016e112 d142016e118 ">
                  <p style="margin-bottom:0;">Effectivity</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142016e112 ">
                  <p style="margin-bottom:0;">Active</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142016e118 ">
                  <p style="margin-bottom:0;">The time policy status. If you
                    select&nbsp;<strong class="uicontrol">Active</strong>, the time policy is available
                    when you create a price list entry, an adjustment, or an
                    override.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142016e112 ">
                  <p style="margin-bottom:0;">Effective Start Date</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142016e118 ">
                  <p>Choose the date and time on which the policy becomes available
                    for use. </p>
                  <p>If you don't enter a date, the current date is
                    set as the Effective Start Date. This field must have a set
                    date.</p>
                  <p style="margin-bottom:0;">When you choose the date, the system automatically
                    populates the time with the current time. If the time policy does
                    not have a current beginning effective start date, you can not use
                    it and it will not appear when you create a price list, adjustment,
                    or override.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d142016e112 ">
                  <p style="margin-bottom:0;">Effective End Date</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142016e118 ">
                  <p>Choose the date and time after which the policy is no longer
                    available for use. </p>
                  <p>The end date can be empty, or you
                    can select a date. The <strong class="uicontrol">Effective End Date</strong> must
                    be greater than or equal to <strong class="uicontrol">Effective Start
                      Date</strong>.</p>
                  <p style="margin-bottom:0;">When you choose the date, the system
                    adds the current time.</p>
                </td>

              </tr>
            </tbody>
          </table>
5. Click Save.