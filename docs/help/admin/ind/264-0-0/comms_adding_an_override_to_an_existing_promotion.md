---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9fdb545aeaea3e99575a233cdd0dd8e05f35d38271b25da22bdc5aec3b3f6022
title: Add an Override to an Existing Promotion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_adding_an_override_to_an_existing_promotion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_adding_an_override_to_an_existing_promotion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f244cb32d55b1497c2ea9018eb2429fe6aa7183aaf004023105a378eebdcdf8b
description: You can select a child product in the structure and modify an existing promotion, add a promotion, or create an offer-level adjustment or override. From a child product, you can define contextual adjustments or overrides for bundled products.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Add an Override to an Existing Promotion

You can select a child product in the structure and modify an existing promotion, add a promotion, or create an offer-level adjustment or override. From a child product, you can define contextual adjustments or overrides for bundled products.

1. In the Structure tab, click a product or child product.
2. In the Edit Relationship panel on the right, click the down arrow to expand the Pricing Adjustments/Overrides section.
3. To add an adjustment click the **+** icon.
4. From the New Adjustment or Override dialog box, select **Override on an existing Promotion**.
5. In the Promotion field, search for and select a promotion.
6. In the Edit Override dialog box, enter the following information.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d188841e78">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d188841e84">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d188841e78 ">
                  <p style="margin-bottom:0;">Display Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d188841e84 ">
                  <p style="margin-bottom:0;">Enter the name of the override. This name is shown in
                    Industries Cart.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d188841e78 ">
                  <p style="margin-bottom:0;">Pricing Details</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d188841e84 ">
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
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d188841e78 ">
                  <p style="margin-bottom:0;">Add timing</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d188841e84 ">
                  <p style="margin-bottom:0;">Click to specify the duration and the events that start
                    and end the override. You can add timing if the product has a
                    time plan/policy.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d188841e78 ">
                  <p style="margin-bottom:0;">Add delay</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d188841e84 ">
                  <p style="margin-bottom:0;">If Add timing is enabled, click to add a delay to when the
                    pricing override starts</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d188841e78 ">
                  <p style="margin-bottom:0;">Availability</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d188841e84 ">
                  <p style="margin-bottom:0;">Specify the start and end dates for the
                    promotion.</p>
                </td>

              </tr>
            </tbody>
          </table>
7. Click **Done**.
8. (optional) Select one or more rule sets to apply to the promotion.
9. Click **Done**.
    
    The new promotion override is applied to the product in the bundle.