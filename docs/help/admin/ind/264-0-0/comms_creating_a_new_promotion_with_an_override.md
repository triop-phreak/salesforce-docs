---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f89222de9e8376119b51cc46b9ff87b4dd0bedbe4166300fe4bc0139727cd28c
title: Create a New Promotion with an Override
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_creating_a_new_promotion_with_an_override.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_creating_a_new_promotion_with_an_override.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e22b1c35bcd262cfd81dbaede1592d290d218bbd8aec9bdad94ee8da9a039d7
description: You can create an override to a promotion when you first create the promotion.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create a New Promotion with an Override

You can create an override to a promotion when you first create the promotion.

1. In the Structure tab, click a product or child product.
2. In the Edit Relationship panel on the right, click the down arrow to expand the Pricing Adjustments/Overrides section.
3. To add an adjustment click the **+** icon.
4. From the New Adjustment or Override dialog box, select **Override on a new Promotion**.
5. In the Add Override dialog box, enter the following information.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d283157e71">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d283157e77">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d283157e71 ">
                  <p style="margin-bottom:0;">Price List</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d283157e77 ">
                  <p style="margin-bottom:0;">Select a price list.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d283157e71 ">
                  <p style="margin-bottom:0;">Promotion Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d283157e77 ">
                  <p style="margin-bottom:0;">Enter a name for the new promotion.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d283157e71 ">
                  <p style="margin-bottom:0;">Display Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d283157e77 ">
                  <p style="margin-bottom:0;">Enter the name of the override. This name is shown in
                    Industries Cart.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d283157e71 ">
                  <p style="margin-bottom:0;">Description</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d283157e77 ">
                  <p style="margin-bottom:0;">Enter a description that can appear in the Promotions list
                    of the cart. As best practice, include the details of the price
                    changes and durations for each product.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d283157e71 ">
                  <p style="margin-bottom:0;">Promo Code</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d283157e77 ">
                  <p style="margin-bottom:0;">Enter a unique code to identify the promotion from other
                    promotions.</p>
                </td>

              </tr>
            </tbody>
          </table>
6. Click **Create Promotion**.
    
    The promotion is saved in the product catalog.
7. Set the pricing and availability information for the adjustment.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d283157e200">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d283157e206">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d283157e200 ">
                  <p style="margin-bottom:0;">Pricing Details</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d283157e206 ">
                  <p>Set the fixed amount and currency of the override
                    price.</p>
                  <p>Select the frequency, such as
                    <strong class="uicontrol">One-time</strong> or
                    <strong class="uicontrol">Monthly</strong>.
                  </p>
                  <p style="margin-bottom:0;">After you set the
                    amount, the Pricing Variable list appears after <strong class="uicontrol">Add
                      timing</strong>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d283157e200 ">
                  <p style="margin-bottom:0;">Add timing</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d283157e206 ">
                  <p style="margin-bottom:0;">Click to specify the duration and the events that start
                    and end the override. You can add timing if the product has a
                    time plan/policy.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d283157e200 ">
                  <p style="margin-bottom:0;">Add delay</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d283157e206 ">
                  <p style="margin-bottom:0;">If Add timing is enabled, click to add a delay to when the
                    pricing override starts.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d283157e200 ">
                  <p style="margin-bottom:0;">Availability</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d283157e206 ">
                  <p style="margin-bottom:0;">Specify the start and end dates for the
                    promotion.</p>
                </td>

              </tr>
            </tbody>
          </table>
8. Click **Done**.
9. (optional) Select one or more rule sets to apply to the promotion.
10. Click **Done**.
    
    The new promotion override is applied to the product in the bundle.