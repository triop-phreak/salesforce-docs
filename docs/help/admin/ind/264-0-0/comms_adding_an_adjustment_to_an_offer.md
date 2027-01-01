---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1aff8a3e613f42e2b8ed4aa00e638feae1d33f076df9bd38e26dc5d4895e6c5a
title: Add an Adjustment to an Offer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_adding_an_adjustment_to_an_offer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_adding_an_adjustment_to_an_offer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fef73cc4eaab624258649e1c21fd9eae424ddf224f969075edeb69a9f388bd4a
description: You can select a child product in the structure and modify an existing promotion, add a promotion, or create an offer-level adjustment or override. From a child product, you can define contextual adjustments or overrides for bundled products.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Add an Adjustment to an Offer

You can select a child product in the structure and modify an existing promotion, add a promotion, or create an offer-level adjustment or override. From a child product, you can define contextual adjustments or overrides for bundled products.

1. In the Structure tab, click a product or child product.
2. In the Edit Relationship panel on the right, click the down arrow to expand the Pricing Adjustments/Overrides section.
3. To add an adjustment click the **+** icon.
4. From the New Adjustment or Override dialog box, select **Adjustment on an Offer**.
5. In the Add Adjustment dialog box, enter the following information.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d377998e71">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d377998e77">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d377998e71 ">
                  <p style="margin-bottom:0;">Price List</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d377998e77 ">
                  <p>Select a price list.</p>
                  <p style="margin-bottom:0;">When the price list is
                    changed, the currency updates with new currency values. If no
                    currency values are present in the price list, the currency field
                    is blank and a price list entry isn’t created. Enter the
                    currencies in the price list to allow the price list entry
                    creation. No error message appears.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d377998e71 ">
                  <p style="margin-bottom:0;">Display Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d377998e77 ">
                  <p style="margin-bottom:0;">Enter the name of the adjustment. This name is shown in
                    Industries Cart.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d377998e71 ">
                  <p style="margin-bottom:0;">Pricing Details</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d377998e77 ">
                  <p>Select the adjustment type (a percentage or a fixed
                    amount).</p>
                  <p>Set the percentage amount or the fixed amount
                    and currency.</p>
                  <p style="margin-bottom:0;">Select the frequency, such as
                    <strong class="uicontrol">One-time</strong> or
                    <strong class="uicontrol">Monthly</strong>.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d377998e71 ">
                  <p style="margin-bottom:0;">Add timing</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d377998e77 ">
                  <p style="margin-bottom:0;">Click to specify the duration and the events that start and
                    end the adjustment. You can add timing if the product has a time
                    plan/policy.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d377998e71 ">
                  <p style="margin-bottom:0;">Add delay</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d377998e77 ">
                  <p style="margin-bottom:0;">If Add timing is enabled, click to add a delay to when the
                    pricing adjustment starts.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d377998e71 ">
                  <p style="margin-bottom:0;">Availability</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d377998e77 ">
                  <p style="margin-bottom:0;">Specify the start and end dates for the
                    promotion.</p>
                </td>

              </tr>
            </tbody>
          </table>
6. Click **Done**.
7. (optional) In the Context Rules, search for and select a rule set to apply.
8. Click **Done**.
    
    The new offer adjustment is applied to the product in the bundle.