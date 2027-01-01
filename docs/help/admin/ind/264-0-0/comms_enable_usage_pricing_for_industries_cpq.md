---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad6546802ce5bb0b17b582d5dd1ea8626e7487c7f0fb1fbc425ad871a2acf872
title: Usage-Based Pricing for Industries CPQ
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_enable_usage_pricing_for_industries_cpq.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_enable_usage_pricing_for_industries_cpq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0653961aba14405d9737cd89599e751cdf8c4ab0a9f90df2eb10236cd2714f10
description: Before you start using the Multi-Site Quote and Order Capture feature, you must enable usage pricing.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Usage-Based Pricing for Industries CPQ

Before you start using the Multi-Site Quote and Order Capture feature, you must enable usage pricing.

1. Log in to Salesforce and go to the App Launcher.
2. Enter Vlocity CMT Administration Console in the quick find search.
    
    The Vlocity CMT Administration Console is displayed.
3. From the Custom Settings section, select **Enable Features**.
4. Navigate to the **Usage Pricing** feature and toggle the switch to enable it.
    
    You will see a confirmation message.
5. Click **Enable**.
    
    You will see a confirmation message indicating that the feature is enabled.
6. Click **OK**.
    
    ![The Usage Pricing setting on the Enable Features page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/energy__usage__pricing.png)

After you enable the usage pricing feature, the following options are available in the Industries Cart.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

If you do not enable the Cost and Margin feature, Usage Pricing is only available in the drop-down menu of the Industries Cart.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Usage Pricing Fields Available in Industries Cart">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d135320e129">
              <p style="margin-bottom:0;">Industries Cart Tab</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d135320e135">
              <p style="margin-bottom:0;">Available Columns with Usage Pricing Enabled</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d135320e141">
              <p style="margin-bottom:0;">Available Columns with Usage Pricing and Cost and Margin
                Enabled</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Industries Cart Tab" class="slds-cell-wrap" style="vertical-align:top;" headers="d135320e129 ">
              <p style="margin-bottom:0;">When you enable the usage pricing feature and the cost and margin
                feature, you will see Usage Pricing + Cost and Margin in the drop-down
                menu in Industries Cart.</p>
            </td>

            <td data-label="Available Columns with Usage Pricing Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d135320e135 ">
              <p style="margin-bottom:0;">Usage Pricing</p>
            </td>

            <td data-label="Available Columns with Usage Pricing and Cost and Margin Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d135320e141 ">
              <p style="margin-bottom:0;">Usage Pricing + Cost and Margin</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Industries Cart Tab" class="slds-cell-wrap" style="vertical-align:top;" headers="d135320e129 ">
              <p style="margin-bottom:0;">New columns for each line item in the Cart are available when you
                enable Usage Pricing. These are calculated based on the usage pricing
                variables you defined.</p>
            </td>

            <td data-label="Available Columns with Usage Pricing Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d135320e135 ">
              <ul>
                <li>
                  <p>Usage Unit of Measure</p>
                </li>

                <li>
                  <p>Usage Price</p>
                </li>

                <li>
                  <p>Usage Price Total</p>
                </li>

              </ul>
            </td>

            <td data-label="Available Columns with Usage Pricing and Cost and Margin Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d135320e141 ">
              <ul>
                <li>
                  <p>Usage Margin</p>
                </li>

                <li>
                  <p>Usage Price</p>
                </li>

                <li>
                  <p>Usage Price Total</p>
                </li>

                <li>
                  <p>Usage Unit of Measure</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Industries Cart Tab" class="slds-cell-wrap" style="vertical-align:top;" headers="d135320e129 ">
              <p style="margin-bottom:0;">New columns in the Total Bar are available when you enable Usage
                Pricing. These are calculated based on the usage pricing variables you
                defined.</p>
            </td>

            <td data-label="Available Columns with Usage Pricing Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d135320e135 ">
              <ul>
                <li>
                  <p>Group Usage Total</p>
                </li>

                <li>
                  <p>Group Recurring Total</p>
                </li>

                <li>
                  <p>Group One Time Total</p>
                </li>

              </ul>
            </td>

            <td data-label="Available Columns with Usage Pricing and Cost and Margin Enabled" class="slds-cell-wrap" style="vertical-align:top;" headers="d135320e141 ">
              <ul>
                <li>
                  <p>Group Usage Total</p>
                </li>

                <li>
                  <p>Usage Margin Total</p>
                </li>

                <li>
                  <p>Group Recurring Total</p>
                </li>

                <li>
                  <p>Recurring Margin Total</p>
                </li>

                <li>
                  <p>Group One Time Total</p>
                </li>

                <li>
                  <p>One Time Margin Total</p>
                </li>

                <li>
                  <p>Group Margin Total</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

- **[Configure Usage Pricing](https://help.salesforce.com/s/articleView?id=ind.comms_configure_usage_pricing.htm&release=264.0.0&type=5)**  
    Follow this workflow to enable usage pricing and configure the pricing element for charges and costs.
- **[Configure Charge Measurements](https://help.salesforce.com/s/articleView?id=ind.comms_configure_charge_measurements.htm&release=264.0.0&type=5)**  
    A charge measurement is a unit of consumption and pricing for utility commodities. Before you configure usage pricing for Energy & Utilities Cloud, configure the charge measurements first.
- **[Set Up Dynamic Usage Quantity](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_dynamic_usage_quantity.htm&release=264.0.0&type=5)**  
    You can source the estimated usage quantity of a service at a service point, premises, subscriber, or service account from various custom fields. A calculation matrix identifies the custom field based on different criteria. You can configure the system to calculate usage pricing for a service based on the usage quantity recorded in the custom field identified in the calculation matrix.
- **[Create a Pricing Element for Usage Pricing Charges](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_pricing_element_for_usage_pricing_charges.htm&release=264.0.0&type=5)**  
    You can create a pricing element for usage pricing charges which you can then apply to a product.
- **[Update Usage Quantity of a Product Using an Attribute](https://help.salesforce.com/s/articleView?id=ind.comms_update_usage_quantity_of_a_product_using_an_attribute.htm&release=264.0.0&type=5)**  
    The usage quantity attribute with the attribute binding configured on it enables you to update the usage quantity of an Industries Cart line item at runtime. Updating the usage quantity of a line item helps to reprice and calculate the usage total price of a product. The default usage price is always set to zero until you update the usage quantity in Industries Cart.
- **[Create a Usage Standard Cost for a Product](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_usage_standard_cost_for_a_product.htm&release=264.0.0&type=5)**  
    You can create a usage standard cost and apply the usage cost to a product.