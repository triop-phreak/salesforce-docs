---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c711acfa0c1a68620eb49daeaf6e05d08799c9cadf9817af791eb6b6266c1ca
title: Set Up an Abandoned Product Browse Trigger
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_set_up_abandoned_product_browse_trigger.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_set_up_abandoned_product_browse_trigger.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ae21551932e8431a6ce555c182c1469463ef2e411a3ed4c9c24f332b1a3520e
description: Configure an abandoned product browse trigger to engage shoppers who view products or product categories, but leave without adding items to their cart or making a purchase.
products:
  - Marketing
release: "264"
---
# Set Up an Abandoned Product Browse Trigger

Configure an abandoned product browse trigger to engage shoppers who view products or product categories, but leave without adding items to their cart or making a purchase.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d45264e47">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45264e47 ">To set up abandoned product browse triggers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45264e47 ">Marketing Triggers Admin permission set</td>

          </tr>
        </tbody>
      </table>

Before you begin, map customer data from your application with the required Data Model Objects (DMOs). For the data model object mappings used by this trigger, see [DMO Mappings for Abandoned Product Browse Trigger](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_dmo_mappings_abandoned_product_browse_trigger.htm&release=264.0.0&type=5 "For the abandoned product browse trigger, map profile, engagement, and contact point DMOs with your customer data. Some engagement DMOs require a specific value to be used for a DMO.").

1. From Setup, in the Quick Find box, enter Marketing Features, and then select **Triggers**.
2. In the Abandoned Product Browse trigger, click **Manage Configuration**.
3. From the trigger configuration page, turn on the trigger.
4. In the Map Data to Data Model Objects (DMOs) section, verify that all required DMOs are mapped with your customer data.
    
    A check mark next to the DMO indicates that it has been mapped correctly.
5. In Set Conditions, set the **Inactivity Period**, which is the time to wait after a customer’s last interaction before this trigger activates.
    
    Set a value between 10 minutes and 7 days.
6. In Define Inactivity, set the criteria that qualify a shopper as inactive for this trigger.
    
    Default filters are automatically applied, and you can select additional criteria to further refine inactivity. For the abandoned product browse trigger, **No purchase** and **No cart activity** are applied by default. To refine inactivity, select **No product page visit** or **No website activity**.
7. In Manage Frequency, set the **Job Frequency** value and unit (minutes, hours, or days).
    
    Job frequency is how often the system evaluates eligible customers and runs the trigger job. Specify a value in minutes (10–59), hours (1–23), or days (1–7). Triggers use data transforms, and each run consumes Data 360 credits, so a higher frequency (more runs) can increase your credit consumption. See [Billing Considerations for Data Transforms](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_transforms.htm&type=5&language=en_US).
8. In the Select Channels section, choose one or more channels to send trigger messages, such as Email, SMS or RCS, WhatsApp, or Mobile App Messaging.
    
    Make sure that the relevant channels are set up in the org.
9. If your data uses values other than the defaults for shopper actions, configure custom engagement values so that this trigger matches your data. See [Configure Custom Engagement Values for Marketing Triggers](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_custom_dmo_values.htm&release=264.0.0&type=5 "Retail marketing triggers detect shopper actions, such as viewing a product or adding an item to a cart, from engagement values in your data model. If your data uses values other than the defaults, configure custom engagement values so that your triggers build audiences from your own data instead of hard-coded defaults.").

After setup, marketers can use the **Abandoned Product Browse** automation event in flows and personalize messages with these fields: Engagement date, Individual ID, First Name, Last Name, Locale, Email Address, Whatsapp Number, SMS and RCS Number, Device ID (MAM), Product SKU, Product Name, Product Image URL, PDP URL, Product Category, Product Subcategory, Current Price.

This event provides browse-event context in the flow resource, including shopper and product details so that marketers can create more relevant journeys, such as sending browse reminders only for higher-value products.

- **[DMO Mappings for Abandoned Product Browse Trigger](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_dmo_mappings_abandoned_product_browse_trigger.htm&release=264.0.0&type=5)**  
    For the abandoned product browse trigger, map profile, engagement, and contact point DMOs with your customer data. Some engagement DMOs require a specific value to be used for a DMO.