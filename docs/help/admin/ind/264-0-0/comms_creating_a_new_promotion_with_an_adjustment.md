---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27a9b895fee59271065a126c67f9c7b524559575cc399d45a13cb6952d6452a0
title: Create a New Promotion with an Adjustment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_creating_a_new_promotion_with_an_adjustment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_creating_a_new_promotion_with_an_adjustment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 847e115f2abbcc3ae24e737cc6840a0807aa9e46ccf55d6a026b42159be036ed
description: You can create an adjustment to a promotion when you first create the promotion.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create a New Promotion with an Adjustment

You can create an adjustment to a promotion when you first create the promotion.

1. In the Structure tab, click a product or child product.
2. In the Edit Relationship panel on the right, click the down arrow to expand the Pricing Adjustments/Overrides section.
3. To add an adjustment click the **+** icon.
4. From the New Adjustment or Override dialog box, select **Adjustment on a new Promotion**.
5. In the Add Adjustment dialog box, enter the following information.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d150524e71">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d150524e77">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150524e71 ">
                  <p style="margin-bottom:0;">Price List</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150524e77 ">
                  <p style="margin-bottom:0;">Select a price list.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150524e71 ">
                  <p style="margin-bottom:0;">Promotion Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150524e77 ">
                  <p style="margin-bottom:0;">Enter a name for the new promotion.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150524e71 ">
                  <p style="margin-bottom:0;">Display Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150524e77 ">
                  <p style="margin-bottom:0;">Enter the name of the adjustment. This name is shown in
                    Industries Cart.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150524e71 ">
                  <p style="margin-bottom:0;">Description</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150524e77 ">
                  <p>Enter a description that can appear in the Promotions list
                    of the cart. As best practice, include the details of the price
                    changes and durations for each product.</p>
                  <p style="margin-bottom:0;">For example, "20% off data
                    plan for 6 months and $150 off the iPhone X".</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150524e71 ">
                  <p style="margin-bottom:0;">Promo Code</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150524e77 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d150524e203">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d150524e209">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150524e203 ">
                  <p style="margin-bottom:0;">Pricing Details</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150524e209 ">
                  <p>Select the adjustment type (a percentage or a fixed
                    amount).</p>
                  <p>Set the percentage amount or the fixed
                    amount and currency.</p>
                  <p style="margin-bottom:0;">Select the frequency, such as
                    <strong class="uicontrol">One-time</strong> or
                    <strong class="uicontrol">Monthly</strong>.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150524e203 ">
                  <p style="margin-bottom:0;">Add timing</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150524e209 ">
                  <p style="margin-bottom:0;">Click to specify the duration and the events that start
                    and end the adjustment. You can add timing if the product has a
                    time plan/policy.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150524e203 ">
                  <p style="margin-bottom:0;">Add delay</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150524e209 ">
                  <p style="margin-bottom:0;">If Add timing is enabled, click to add a delay to when the
                    pricing adjustment starts.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d150524e203 ">
                  <p style="margin-bottom:0;">Availability</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150524e209 ">
                  <p style="margin-bottom:0;">Specify the start and end dates for the
                    promotion.</p>
                </td>

              </tr>
            </tbody>
          </table>
8. Click **Done**.
9. (Optional) Select one or more rule sets to apply to the promotion.
10. Click **Done**.
    
    The new promotion adjustment is applied to the product in the bundle.