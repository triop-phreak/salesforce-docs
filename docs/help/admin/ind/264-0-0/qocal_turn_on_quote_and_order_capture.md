---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 900bac9abea9d43bf6b6d94045caac37bcadbf63ac9fcbffbeca43c6787a6d97
title: Enabling Revenue Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_turn_on_quote_and_order_capture.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_turn_on_quote_and_order_capture.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 335b44491bfd57283f32fee9433a8d2a586fcd84cf48768461ba1c384de805ef
description: Give your users access to Transaction Management. Also, enable optional features to enhance the sales experience for your reps.
products:
  - Revenue Cloud
release: "264"
---
# Enabling Revenue Settings

Give your users access to Transaction Management. Also, enable optional features to enhance the sales experience for your reps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d172677e71">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d172677e71 ">To turn on quote and order capture:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d172677e71 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Revenue Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important The order for enabling features and assigning permissions can vary, so if you encounter an error during enablement, check that you have the required permission sets. Skip these steps if the feature is already active in your scratch org definition file.

## Turn On Revenue Cloud

If you haven’t done it yet, enable Revenue Cloud Features to give your users access to Transaction Management’s object and features.

1. From Setup, in the Quick Find box, find and select **Revenue Settings**.
2. Verify that Enable Revenue Cloud Features is turned on.

## Set Up Application Usage Type

Set up proper application tagging to support Revenue Lifecycle Management

1. From Setup, in the Quick Find box, find and select **Revenue Settings**.
2. Turn on Create Application Usage Type for Revenue Cloud.

## Set Up Quote

Set up quotes and quote line items across your Salesforce org.

1. From Setup, in the Quick Find box, find and select **Quote Settings**.
2. Select the option for enabling quotes.
3. Then, select **Create Quotes Without a Related Opportunity**.
4. Save your changes.
5. Add quotes to the Opportunity page.
    1. From Object Manager, select the Opportunity object.
    2. On the Page Layout Selection page, select **Opportunity Layout** to include Quotes related list.

## Set Up Order

Use the Order Settings page to control whether users in your organization have the ability to create and manage orders.

1. From Setup, in the Quick Find box find and select **Order Settings**.
2. Select these settings.
    - Enable Orders
    - Enable Negative Quantity
    - Enable Enhanced Commerce Orders
    - Enable Zero Quantity
3. Save your changes.

When you enable the Enhance Commerce Orders option, it makes the Total Line Amount field available and the Unit Price optional on order items.

The total price is calculated based on the fields that you provide.

- If both Unit Price and Total Line Amount are specified, then the Total Line Amount is used as the final price.
- If only Unit Price is specified, then the total price is the Unit Price multiplied by the quantity.

All final prices are automatically rounded to the currency's smallest denomination (for example, to the nearest cent for USD) based on the ISO 4217 standard, not your Salesforce org's currency settings.

## Set Up Flows

Build flows for managing assets and creating contracts and orders from quotes.

1. From Setup, in the Quick Find box, find and select **Revenue Settings**.
2. Scroll and search for **Set Up Flow for Managing Assets**.
    1. Provide the API name of the screen flow that will be used when amending, renewing, and canceling assets. To use the predefined flow, keep the default value, runtime\_revenue\_arcflows\_\_arcFlow. To use a custom flow, enter the API name of the flow that you created.
    2. Save your changes.
3. Scroll and search for **Set Up Flow for Creating Contracts from Quotes**.
    1. Provide the API name of the screen flow that will be used when converting a quote to a contract. To use the predefined flow, keep the default value, rev\_contracts\_\_CreateCntrFromQuote. To use a custom flow, enter the API name of the flow that you created.
    2. Save your changes.
4. Scroll and search for **Set Up Flow for Creating Orders from Quotes**.
    1. Provide the API name of the screen flow that will be used when creating orders from a quote using the Create Order button. To use the predefined flow, keep the default value, revenue\_adv\_q2o\_\_CreateOrdersFromQuote. To use a custom flow, enter the API name of the flow that you created.
    2. Save your changes.
5. To assetize orders using Assetize Order flow, asset managers should follow these steps:
    1. From Setup, in the Quick Find box, find and select **Flows**.
    2. From the Flow Label column, select **Assetize Order**.
    3. Click **Save As New Flow** and enter a new name to override the original flow.
    4. Edit the new flow.
        
        Users can edit the flow as needed by selecting a node and then clicking **Edit**.
    5. Save and activate your flow.

## Set Up Product Configurator

Simplify product configuration for your quotes and orders with these settings.

1. From Setup, in the Quick Find box, find and select **Revenue Settings**.
2. Turn on Configure Products at Runtime.

## Set Up Salesforce Pricing

To ensure accurate pricing for your quotes and orders, enable Salesforce Pricing for your org.

1. From Setup, in the Quick Find box, find and select **Salesforce Pricing Settings**.
2. Turn on Salesforce Pricing.
3. Verify that your Salesforce org has a default pricing procedure. To learn how to select a pricing procedure, see [Select a Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.pricing_set_default_pricing_procedure.htm&language=en_US).
4. To give sales reps detailed insights into each step of the pricing calculation process, turn on Price Waterfall. To turn on price waterfall, see [Set Up Price Waterfall.](https://help.salesforce.com/s/articleView?id=ind.pricing_set_up_price_waterfall_salesforce_pricing.htm&language=en_US)

## Set Up Contract Pricing

Use custom fields beyond the default product and selling model rules.

1. From Setup, in the Quick Find box, find and select **Revenue Settings**.
2. Turn on Customize Contract Pricing.

## Additional Quote and Order Capture Setup

Set up features that provide your sales reps, partners, and customers with the capabilities required to efficiently manage quotes and orders.

1. From Setup, in the Quick Find box, find and select **Revenue Settings**.
2. Turn on the following settings.
    1. [Ramp Deals for Groups in Quotes and Orders](https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_ramp_deals_for_groups.htm&release=264.0.0&type=5 "Complete these essential setup steps before configuring your highly recommended group-based ramp deals.")
        
        Ramp deals for groups make it easier for sales reps to break down complex, long-term deals for multiple products into smaller, time-based segments. Ramp deals for groups are supported only in the Sales Transaction Line Editor and aren’t supported in the Transaction Line Editor.
    2. Enable Groups in quotes and orders
        
        Allow users to group their line items in both quotes and orders
3. For a better quote and order capture experience, consider enabling these optional settings.
    - Clone Quotes and Orders
    - Hide Price Refresh Notification
4. To process quotes and orders more efficiently by applying custom rules based on attributes like size and complexity, turn on Transaction processing for quotes and orders.
    
    This feature can't be turned off once it's activated.
5. To generate quote PDFs or order forms from the UI directly, turn on Document Builder.
6. To provide users the ability to recalculate prices immediately when they edit a line, instead of only upon saving the transaction, turn on Instant Pricing.
    
    Users see the Instant Pricing setting on quotes and orders. By default, the setting is turned off on quotes and orders.
7. To turn on the Instant Pricing setting on quotes and orders by default, turn on Instant Pricing Active by Default.
    
    This setting is available only after you turn on the Instant Pricing setting on the Revenue Settings page. Instant Pricing Active by Default is supported only in the Sales Transaction Line Editor and isn’t supported in the Transaction Line Editor.
8. To make sure pricing procedures can access sensitive data, and prevent users from accessing that data, turn on Elevated Data Access for Pricing Quotes and Orders.
    
    After you turn on this setting, set restrictive field and object permissions for users based on your business requirements.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

- To hide the notification that appears when quote or order prices aren’t updated, turn on the Hide Price Refresh Notification setting. However, we recommend that you keep the notification on, because hiding it may affect saving quotes and creating orders because you could be using outdated prices. After a user modifies any price-impacting fields, to refresh the prices, they can click **Reprice All**.

## Set Up As-Is Renewal

Offer customers greater pricing transparency and flexibility during renewals by locking in the original price for a portion of their assets. This process makes sure that all other subscriptions are accurately repriced and extended, and correctly handles complex renewals with varying quantities and prices.

1. From Setup, in the Quick Find box, find and select **Revenue Settings**.
2. Turn on **As-Is Renewals**.

## Set Up the Line Editor in Transaction Management

Set up the Transaction Line Editor or Sales Transaction Line Editor on the Quote or Order record page so sales reps can organize, edit, and review transactions efficiently.

You can add and customize the line editor to manage how quote and order line items appear in the grid. See [Add and Customize the Transaction Line Editor or Sales Transaction Line Editor](https://help.salesforce.com/s/articleView?id=ind.qocal_customize_transaction_line_editor.htm&language=en_US).

## Turn On Tax Calculations for Quotes and Orders

Provide customers the estimated tax on their quotes and orders.

Set up a tax engine and create a tax policy before you enable tax configurations for Revenue Cloud. To learn more, see [Tax Configurations in Transaction Management](https://help.salesforce.com/s/articleView?id=ind.qocal_automate_tax_calculations.htm&language=en_US).

1. From Setup, in the Quick Find box, enter Revenue, and then select **Revenue Settings**.
2. Turn on Add Estimated Taxes to Quotes and Orders.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note After you enable tax calculations, ensure accurate tax details by verifying that the tax attributes are mapped and synced to their data source in SalesTransactionContext or your extended context definition. See [Upgrade Context Definition](https://help.salesforce.com/s/articleView?id=ind.context_service_upgrade_context_definitions.htm&language=en_US).

To proceed with the rest of the Revenue Cloud setup, see [Set Up Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.set_up_revenue_cloud.htm&language=en_US).