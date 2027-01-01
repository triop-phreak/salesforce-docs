---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3988f3dfff1f05d53d2a00be7d9042653b9103b1439489a176f9534b7495877b
title: Create a Time Plan for a Product's Price in the Pricing Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_a_time_plan_for_a_product_s_price_in_the_pricing_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_a_time_plan_for_a_product_s_price_in_the_pricing_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 151f53f0c3d37b226996bf58b83af64922385eb0a0dbbf1b7cd8dca6c5928b11
description: A time plan defines the length of time that pricing applies to a product. Time plans apply to adjustments and overrides for products in bundles or promotions.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create a Time Plan for a Product's Price in the Pricing Designer

A time plan defines the length of time that pricing applies to a product. Time plans apply to adjustments and overrides for products in bundles or promotions.

You can assign a time plan to the following pricing entities:

- An adjustment to the base price of a product in a bundle.
- An adjustment to the base price of a product within a promotion.
- An override of the base price of a product in a bundle.
- An override of the base price of a product within a promotion.
- A base price. However, base prices do not typically have time plans or time policies assigned.

To create a time plan to use when creating a price list entry for a product:

1. From the App Launcher, click Vlocity Pricing Designer.
2. Click Time Plan from the navigation menu.
    
    ![Time Plan highlighted in the navigation menu for Pricing Designer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/vpd_navmenutplan.png)
3. Click New.
4. Enter the following information on the **New Time Plan** dialog. Fields marked with an asterisk are required.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d138519e118">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d138519e124">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d138519e118 d138519e124 ">
                  <p style="margin-bottom:0;">General
                    Properties</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d138519e118 ">
                  <p style="margin-bottom:0;">Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d138519e124 ">
                  <p style="margin-bottom:0;">Enter the time plan name. Indicate the plan duration and the
                    units of measure for the duration.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d138519e118 ">
                  <p style="margin-bottom:0;">Description</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d138519e124 ">
                  <p style="margin-bottom:0;">Enter a description for the plan, such as&nbsp;<kbd>2-year
                      time plan</kbd>&nbsp;or&nbsp;<kbd>24-month time
                      plan</kbd>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d138519e118 ">
                  <p style="margin-bottom:0;">Total Duration</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d138519e124 ">
                  <p style="margin-bottom:0;">Enter a number for the duration period.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d138519e118 ">
                  <p style="margin-bottom:0;">Total Duration Unit of Measure</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d138519e124 ">
                  <p>Select the duration type for the number you entered in
                    the&nbsp;Total Duration&nbsp;field. Options include:</p>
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
                      <p>Quarter</p>
                    </li>

                    <li>
                      <p>Year</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d138519e118 d138519e124 ">
                  <p style="margin-bottom:0;">Effectivity</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d138519e118 ">
                  <p style="margin-bottom:0;">Active</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d138519e124 ">
                  <p style="margin-bottom:0;">The time plan status. If you select&nbsp;Active, the time plan is
                    available for use when you create a price list entry or an
                    adjustment or override.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d138519e118 ">
                  <p style="margin-bottom:0;">Effective Start Date</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d138519e124 ">
                  <p>Specify the date and time the time plan becomes available for
                    use. </p>
                  <p>If you don't enter a date, the current date is set
                    as the Effective Start Date. This field must have a set
                    date.</p>
                  <p style="margin-bottom:0;">When you choose the date, the system automatically
                    populates the time with the current time. If the time plan does not
                    have a beginning effective date that is current, you will not be
                    able to use it and it will not appear when you create a price list
                    entry or an adjustment or override.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d138519e118 ">
                  <p style="margin-bottom:0;">Effective End Date</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d138519e124 ">
                  <p>Specify the date and time on which the time plan is no longer
                    available for use. </p>
                  <p>The end date can be empty, or you
                    can select a date. The <strong class="uicontrol">Effective End Date</strong> must
                    be greater than or equal to <strong class="uicontrol">Effective Start
                      Date</strong>.</p>
                  <p style="margin-bottom:0;">When you choose the date, the system
                    adds the current time. If you choose an&nbsp;Effective Until&nbsp;date, the
                    time plan will not be available for use after that date.</p>
                </td>

              </tr>
            </tbody>
          </table>
5. Click Save.