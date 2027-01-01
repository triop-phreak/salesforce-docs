---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1150bf9224661e41796756cfa5d8710f687570dd08c28b60d7399d630d9eeef8
title: Add an Override to an Offer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_adding_an_override_to_an_offer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_adding_an_override_to_an_offer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 643e969738e0bb5366e2f41ec6ea340cc99f208b43f65374ab421029a2888c4b
description: You can select a child product in the structure and modify an existing promotion, add a promotion, or create an offer-level adjustment or override. From a child product, you can define contextual adjustments or overrides for bundled products.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Add an Override to an Offer

You can select a child product in the structure and modify an existing promotion, add a promotion, or create an offer-level adjustment or override. From a child product, you can define contextual adjustments or overrides for bundled products.

1. In the Structure tab, click a product or child product.
2. In the Edit Relationship panel on the right, click the down arrow to expand the Pricing Adjustments/Overrides section.
3. To add an adjustment click the **+** icon.
4. From the New Adjustment or Override dialog box, select **Override on an Offer**.
5. In the Add Override dialog box, enter the following information.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141532e71">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141532e77">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d141532e71 ">
                  <p style="margin-bottom:0;">Price List</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d141532e77 ">
                  <p style="margin-bottom:0;">Select a price list.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d141532e71 ">
                  <p style="margin-bottom:0;">Display Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d141532e77 ">
                  <p style="margin-bottom:0;">Enter the name of the override. This name is shown in
                    Industries Cart.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d141532e71 ">
                  <p style="margin-bottom:0;">Pricing Details</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d141532e77 ">
                  <p>Set the fixed amount and currency of the override
                    price</p>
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
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d141532e71 ">
                  <p style="margin-bottom:0;">Add timing</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d141532e77 ">
                  <p style="margin-bottom:0;">Click to specify the duration and the events that start
                    and end the adjustment. You can add timing if the product has a
                    time plan/policy.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d141532e71 ">
                  <p style="margin-bottom:0;">Add delay</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d141532e77 ">
                  <p style="margin-bottom:0;">If Add timing is enabled, click to add a delay to when the
                    pricing adjustment starts.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d141532e71 ">
                  <p style="margin-bottom:0;">Availability</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d141532e77 ">
                  <p style="margin-bottom:0;">Specify the start and end dates for the
                    promotion.</p>
                </td>

              </tr>
            </tbody>
          </table>
6. Click **Done**.
7. (optional) Select one or more rule sets to apply to the promotion.
8. Click **Done**.
    
    The new offer override is applied to the product in the bundle.