---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 766361722724be83447f5a07b632908c4d3cc17a438d2b16dd82936750d00541
title: Set Up an Abandoned Shopping Cart Trigger
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_set_up_abandoned_shopping_cart_trigger.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_set_up_abandoned_shopping_cart_trigger.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cdfc80fb39c02abfe6c7c2952e516b623ab912e13606e358287f6b9a414bd4d6
description: Configure an abandoned shopping cart trigger to re-engage shoppers who add items to a cart, but leave before completing their purchase.
products:
  - Marketing
release: "264"
---
# Set Up an Abandoned Shopping Cart Trigger

Configure an abandoned shopping cart trigger to re-engage shoppers who add items to a cart, but leave before completing their purchase.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d72257e45">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72257e45 ">To set up abandoned shopping cart triggers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72257e45 ">Marketing Triggers Admin permission set</td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Map customer data from your app with the required Data Model Objects (DMOs) for this trigger to make sure that your commerce data source sends cart and checkout events to your marketing data model. For the DMO mappings used by this trigger, see [DMO Mappings for Abandoned Shopping Cart Trigger](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_dmo_mappings_abandoned_cart_trigger.htm&language=en_US&type=5).
- Make sure that the relevant channels are set up in the org.

1. From Setup, in the Quick Find box, enter Marketing Features, and then select **Triggers**.
2. In the Abandoned Shopping Cart trigger, click **Manage Configuration**.
3. From the trigger configuration page, turn on the trigger.
4. In the Review Data Model Object (DMO) Mapping section, verify that all required DMOs are mapped with your customer data.
    
    1. To keep messaging personalized and relevant based on the recent state of the cart after a user enters a flow, select **Track shopping cart after a user enters a flow** and map the additional cart DMOs. If you select this option, make sure to map the Shopping Cart Product Engagement DMO. If you aren’t using the real-time cart state information in the flow, leave this option deselected.
    2. To review the fields, click **View All Fields**.
        
        The **Abandoned Shopping Cart DMO Fields** window includes **Required DMOs**, **Cart DMOs After Flow Entry**, and **Channel DMOs**. A check mark next to a field indicates that the field is mapped.
    
    This action consumes Data 360 credits and mapping optional DMOs can add to your costs.
5. In Set Conditions, set the **Inactivity Period**, which is the time to wait after a customer’s last interaction before this trigger activates.
    
    Set a value between 10 minutes and 7 days.
6. In Define Inactivity, set the criteria that qualify a shopper as inactive for this trigger.
    1. Review the default filters.
        
        For the abandoned shopping cart trigger, **No purchase** is applied by default.
    2. To refine inactivity, select **No cart activity**, **No product page visit**, or **No website activity**.
        
        To select **No website activity**, make sure to map the Website Engagement DMO fields.
7. In Manage Frequency, set the **Job Frequency** value and unit (minutes, hours, or days).
    
    Job frequency is how often the system evaluates eligible customers and runs the trigger job. Specify a value in minutes (10–59), hours (1–23), or days (1–7). Triggers use data transforms, and each run consumes Data 360 credits, so a higher frequency (more runs) can increase your credit consumption. See [Billing Considerations for Data Transforms](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_transforms.htm&type=5&language=en_US).
8. In the Select Channels section, select one or more channels to send trigger messages, such as Email, SMS or RCS, WhatsApp, or Mobile App Messaging.
    
    Make sure to map a channel’s DMO before you can select it for outbound messages. For example, map the Contact Point Email DMO fields to select **Email**.
9. If your data uses values other than the defaults for shopper actions, configure custom engagement values so that this trigger matches your data. See [Configure Custom Engagement Values for Marketing Triggers](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_custom_dmo_values.htm&release=264.0.0&type=5 "Retail marketing triggers detect shopper actions, such as viewing a product or adding an item to a cart, from engagement values in your data model. If your data uses values other than the defaults, configure custom engagement values so that your triggers build audiences from your own data instead of hard-coded defaults.").
10. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_example.png)

Example

Inactivity period and **Job Frequency** work together. For example, if the **Inactivity period** is set to 30 minutes and **Job Frequency** is set to 15 minutes, the trigger evaluates shoppers every 15 minutes by looking back 30 minutes from each run. If the trigger runs at 10:00 AM, it evaluates for any customer who is qualified as inactive between 9:15 AM to 9:30 AM will become eligible for this trigger. Customers receive a message approximately within 45 minutes of inactivity, which is the duration obtained by combining the job frequency and inactivity period.

A shopper gets a message only when they remain inactive for the full 30-minute window at the time of a run. If the shopper interacts during that window, the inactivity timer resets and the message is deferred to a later run.

After setup, marketers can use the **Abandoned Shopping Cart** automation event in flows. This event includes cart and product context in the flow resource. Available fields are: Engagement date, Individual ID, First Name, Last Name, Locale, Email Address, WhatsApp Number, SMS and RCS Number, Device ID(MAM), SSC CartID, Total Product Count, Total Product Quantity, Total Cart Value.

- Marketing Abandoned Shopping Cart SSC: Includes cart-level state for each customer. Fields are Engagement date, SSC CartID, Individual ID, Total Cart Value, Total Product Quantity, SSC Status (Purchased or Abandoned), Locale, Shopping Cart Engagement Id.
- Marketing Abandoned Shopping Cart SSPC: Includes the product-level state for each cart. Fields are Engagement date, Shopping Cart Product Engagement Id, Latest Product Quantity, SSC CartID, Product Category, Product Subcategory, Product SKU, Product Name, Current Price, Product Image URL, PDP URL, Product ID, and Individual ID.
- [**DMO Mappings for Abandoned Shopping Cart Trigger**](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_dmo_mappings_abandoned_cart_trigger.htm&language=en_US&type=5) For the abandoned shopping cart trigger, map profile, engagement, and contact point DMOs with your customer data. Some engagement DMOs require a specific value to be used for a DMO.

- **[DMO Mappings for Abandoned Shopping Cart Trigger](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_dmo_mappings_abandoned_cart_trigger.htm&release=264.0.0&type=5)**  
    For the abandoned shopping cart trigger, map profile, engagement, and contact point DMOs with your customer data. Some engagement DMOs require a specific value to be used for a DMO.