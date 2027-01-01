---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 890639cb6c03d3c36304dd8b8b301f31995106ba441dc79e32ba90b351374ef3
title: Define Custom Discounts from the Cart in LWC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_define_custom_discounts_from_the_cart_in_lwc_203793.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_define_custom_discounts_from_the_cart_in_lwc_203793.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5143deee3a7641092c3878c762d97819857cfc77b06ecf976b6d7868d3e5215
description: You can view discounts that are eligible for your order, account, or contract in the selectable list of the Industries CPQ Cart. You can create custom discounts in the Cart if none of the available discounts match your criteria. In this scenario, you can create a custom discount for a set of products or catalog and assign a custom discount amount with a custom time frame (if required).
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Define Custom Discounts from the Cart in LWC

You can view discounts that are eligible for your order, account, or contract in the selectable list of the Industries CPQ Cart. You can create custom discounts in the Cart if none of the available discounts match your criteria. In this scenario, you can create a custom discount for a set of products or catalog and assign a custom discount amount with a custom time frame (if required).

Starting in Winter '23, you can asynchronously apply discounts to items in your cart.

1. From the Industries CPQ app, open an order to view it in the Cart.
2. From the Cart tab, click **Add Discount**.
3. In the Apply Discount dialog, click **Create Custom Discount**.
    
    ![Apply Discount](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_cart_create_custom_discount.png)
4. In the product pricing dialog, enter the **Adjust Pricing** information
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85274e83">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85274e89">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85274e83 ">
                  <p style="margin-bottom:0;">Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85274e89 ">
                  <p style="margin-bottom:0;">Enter the name of the discount.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85274e83 ">
                  <p style="margin-bottom:0;">Allocation</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85274e89 ">
                  <p style="margin-bottom:0;">Select the type of discount. It can be order-based, account-based, or contract-based.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85274e83 ">
                  <p style="margin-bottom:0;">Description</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85274e89 ">
                  <p style="margin-bottom:0;">Enter a brief description of the custom discount.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85274e83 ">
                  <p style="margin-bottom:0;">Apply To</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85274e89 ">
                  <p>Select the products that the discount applies to.</p>
                  <ul>
                    <li>
                      <p>All Items in Cart — Apply the custom discount to all items in the Cart.</p>
                    </li>

                    <li>
                      <p>Specific Products — Select this option if you want the custom discount to apply to a specific category and product. Search for and select the category and product that the custom discount applies to.</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85274e83 ">
                  <p style="margin-bottom:0;">Amount</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85274e89 ">
                  <p>Select whether the discount is recurring or one-time. </p>
                  <ul>
                    <li>
                      <p>One Time — Enter the one-time custom discount amount to apply in either percentage or an absolute value.</p>
                    </li>

                    <li>
                      <p>Recurring — Enter the recurring monthly custom discount amount to apply in either percentage or an absolute value. From the Policy list, select the duration of the recurring discount. </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85274e83 ">
                  <p style="margin-bottom:0;">Duration</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85274e89 ">
                  <p style="margin-bottom:0;">Select whether to specify an end date or a number of months for the duration of the discount.</p>
                </td>

              </tr>
            </tbody>
          </table>
5. Click **Save & Apply**.
    
    Starting in Winter '23, you can asynchronously apply discounts. This allows you to browse the catalog or update the cart while Industries CPQ reprices items in the cart.
    
    To apply discounts asynchronously, click **Notify Me Later**. If you click **I will wait**, the discounts are not applied asynchronously. When applying asynchronous discounts, CPQ reprices in the background. Once the discounts are applied, Industries CPQ sends you a notification.
6. To receive a bell notification when discounts are applied asynchronously after clicking Notify Me Later, you can create a custom notification.
    1. From Setup, in the Quick Find Box, enter Notification Builder, and select **Custom Notifications**.
    2. Click **New**.
    3. For Custom Notification Name, enter MassDiscount.
    4. For API Name, enter MassDiscount
    5. Under Supported Channels, select **Desktop** and **Mobile**.
    6. Click **Save**.

The custom discount is added to the Discounts section. The status of the discount depends on the CPQ Custom Setting, "Cart Level Discount Approval Required".