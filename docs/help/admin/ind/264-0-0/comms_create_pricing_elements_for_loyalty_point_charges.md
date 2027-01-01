---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1c7512bc99dbafa6537c6449639463eb8468fefa82be5124ac612953ce506d9
title: Create Pricing Elements for Loyalty Point Charges
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_pricing_elements_for_loyalty_point_charges.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_pricing_elements_for_loyalty_point_charges.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46f8aec6f87acdafe7483eb669f68dec46ca87e0c9f0e74d3e7a26bb576915a3
description: When you create price list entries for products that have charges in loyalty points, you must have existing pricing elements that contain those charges.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create Pricing Elements for Loyalty Point Charges

When you create price list entries for products that have charges in loyalty points, you must have existing pricing elements that contain those charges.

1. Navigate to the Product Console.
2. Find and open the price list where you want to create the pricing element charge.
3. Click Standalone Pricing Elements.
4. Click **New**.
5. In the configuration panel in the **Pricing Variable** section, enter the search criteria to find the One Time Loyalty pricing variable.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Pricing Variable Section">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d406960e74">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d406960e80">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d406960e74 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Charge Type</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d406960e80 ">
                  <p style="margin-bottom:0;">Charge type searches for the pricing variable designating a one-time charge. Select One-time.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d406960e74 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Type</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d406960e80 ">
                  <p style="margin-bottom:0;">Type searches for the pricing variable designating a price type. Choose Price.</p>
                </td>

              </tr>
            </tbody>
          </table>
    
    - In **Charge Type**, choose One-time.
    - In **Sub-Type**, choose Standard.
    - In **Type**, Price.
6. Click **Search**.
7. In the search results under Select a Pricing Variable, choose the pricing variable created for loyalty points, such as "One Time Loyalty".
8. Complete the **General Properties** section.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="General Properties Section">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d406960e203">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d406960e209">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d406960e203 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Name</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d406960e209 ">
                  <p>Include the amount and your company's term for loyalty points. </p>
                  <p style="margin-bottom:0;">Make sure the name of the pricing element indicates as much information about the price as possible, such as the amount and "loyalty points" or whatever name you have for loyalty credits, for example, "2500 Loyalty Points".</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d406960e203 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Code</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d406960e209 ">
                  <p style="margin-bottom:0;">A unique code to identify the pricing element. Make sure there are no spaces or special characters. As best practice, use uppercase.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d406960e203 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Display Text</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d406960e209 ">
                  <p style="margin-bottom:0;">Include the amount and your company's term for loyalty points.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d406960e203 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Base Price</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d406960e209 ">
                  <p style="margin-bottom:0;">Don't select base price when creating a pricing element charge.</p>
                </td>

              </tr>
            </tbody>
          </table>
9. Complete the **Currency Value**.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Currency Value Section">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d406960e322">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d406960e328">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d406960e322 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Loyalty Amount</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d406960e328 ">
                  <p style="margin-bottom:0;">Enter the amount of loyalty points.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d406960e322 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Loyalty Code</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d406960e328 ">
                  <p style="margin-bottom:0;">Choose PTS.</p>
                </td>

              </tr>
            </tbody>
          </table>
10. Complete the Effectivity section.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Effectivity Section">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d406960e402">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d406960e408">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d406960e402 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Effective From</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d406960e408 ">
                  <p style="margin-bottom:0;">The date and time the pricing element becomes available for use. When you choose the date, the system automatically populates the time with the current time. If the pricing element does not have a beginning effective date that is current, you will not be able to use it and it will not appear in the search results for pricing elements when you create a price list entry.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d406960e402 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Effective Until</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d406960e408 ">
                  <p style="margin-bottom:0;">The date and time the pricing element is no longer available for use. When you choose the date, the system adds the current time. If you choose an Effective Until date, the pricing element will not be available after that date.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d406960e402 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Active</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d406960e408 ">
                  <p style="margin-bottom:0;">The status of the pricing element. If <strong class="uicontrol">Active</strong> is selected, the pricing element will appear in the search results for pricing elements when you create a price list entry.</p>
                </td>

              </tr>
            </tbody>
          </table>
11. Click **Save**.