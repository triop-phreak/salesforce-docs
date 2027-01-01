---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c249dd23e1cb23639f9614e93f9fbfcadc0efe03e5be3c1fb2baea5c6410eb75
title: Set Up a Product Low Inventory Trigger
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_set_up_product_low_inventory_trigger.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_set_up_product_low_inventory_trigger.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba8f55da58694541604f7c5e6ad56e477ff8dfead76667785788946486f244f4
description: Configure a product low inventory trigger to notify shoppers when product inventory falls below a defined threshold.
products:
  - Marketing
release: "264"
---
# Set Up a Product Low Inventory Trigger

Configure a product low inventory trigger to notify shoppers when product inventory falls below a defined threshold.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d33493e47">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33493e47 ">To set up product low inventory triggers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33493e47 ">Marketing Triggers Admin permission set</td>

          </tr>
        </tbody>
      </table>

Before you begin, map customer data from your application with the required Data Model Objects (DMOs). For the data model object mappings used by this trigger, see [DMO Mappings for Product Low Inventory Trigger](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_dmo_mappings_product_low_inventory_trigger.htm&release=264.0.0&type=5 "For the product low inventory trigger, map catalog, profile, engagement, and contact point DMOs with your customer data.").

1. From Setup, in the Quick Find box, enter Marketing Features, and then select **Triggers**.
2. From the available triggers, select Product Low Inventory and click **Manage Configuration**.
3. From the trigger configuration page, turn on the trigger.
4. In the Map Data to Data Model Objects (DMOs) section, verify that all required DMOs are mapped with your customer data.
    
    A check mark next to the DMO indicates that it has been mapped correctly.
5. In Set Conditions, set the **Lookback Period**, which is the time range used to check a customer’s product interest before stock changes are evaluated.
    
    Set a value between 1 and 60 days.
6. In Set Conditions, set the **Low Inventory Threshold**, which is the stock quantity that activates this trigger.
    
    Set a value between 1 and 1,000,000 units.
7. To identify highly engaged shoppers, enter the minimum number of product page visits during the lookback period that's required to qualify a shopper for this trigger.
    
    Enter a value from 1 to 100.
8. In Define Purchaser Exclusions, define the trigger behavior for shoppers who made a purchase in the lookback period.
    
    **Exclude shoppers who purchased the visited product** is applied by default. To also skip shoppers who made any purchase during the lookback period, select **Exclude shoppers who purchased any product**.
9. In Manage Frequency, set the **Job Frequency** value and unit.
    
    Job frequency is how often the system evaluates eligible customers and runs the trigger job. Specify a value in minutes (10–59), hours (1–23), or days (1–7). Triggers use data transforms, and each run consumes Data 360 credits, so a higher frequency (more runs) can increase your credit consumption. See [Billing Considerations for Data Transforms](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_transforms.htm&type=5&language=en_US).
10. In the Select Channels section, choose one or more channels to send trigger messages, such as Email, SMS or RCS, WhatsApp, or Mobile App Messaging.
    
    Make sure that the relevant channels are set up in the org.

After setup, marketers can use **Product Low Inventory** as an automation event in flows and personalize messages with these fields: Engagement date, Individual ID, First Name, Last Name, Locale, Email Address, WhatsApp Number, SMS and RCS Number, Device ID (MAM), Product SKU, Product Name, Product Image URL, PDP URL, Product Category, Product Subcategory, Current Price, Current Stock Count, Previous Stock Count.

This event provides product and shopper context in the flow resource so marketers can personalize low-inventory notifications to relevant audiences and improve engagement by prioritizing high-intent product interest.

- **[DMO Mappings for Product Low Inventory Trigger](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_dmo_mappings_product_low_inventory_trigger.htm&release=264.0.0&type=5)**  
    For the product low inventory trigger, map catalog, profile, engagement, and contact point DMOs with your customer data.