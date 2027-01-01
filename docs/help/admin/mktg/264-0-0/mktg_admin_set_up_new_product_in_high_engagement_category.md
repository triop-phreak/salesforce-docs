---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd6d8ebd24c5c221d2828c2df977307b3becff6debf01c29e775023416fa0571
title: Set Up a New Product in High Engagement Category Trigger
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_set_up_new_product_in_high_engagement_category.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_set_up_new_product_in_high_engagement_category.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 654a7841c9745c12231805bdd5a576c369339dcd9568076df80964fb4b947323
description: Configure a new product in high engagement category trigger to notify shoppers when a new product becomes available in a category they engage with the most.
products:
  - Marketing
release: "264"
---
# Set Up a New Product in High Engagement Category Trigger

Configure a new product in high engagement category trigger to notify shoppers when a new product becomes available in a category they engage with the most.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d53367e47">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53367e47 ">To set up new product in high engagement category
              triggers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53367e47 ">Marketing Triggers Admin permission set</td>

          </tr>
        </tbody>
      </table>

Before you begin, map customer data from your application with the required Data Model Objects (DMOs). For the data model object mappings used by this trigger, see [DMO Mappings for New Product in High Engagement Category Trigger](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_dmo_mappings_new_product_high_engagement_category_trigger.htm&release=264.0.0&type=5 "For the new product in high engagement category trigger, map profile, engagement, product, catalog, and contact point DMOs with your customer data.").

1. From Setup, in the Quick Find box, enter Marketing Features, and then select **Triggers**.
2. From the available triggers, select New Product in High Engagement Category and click **Manage Configuration**.
3. From the trigger configuration page, turn on the trigger.
4. In the Map Data to Data Model Objects (DMOs) section, verify that all required DMOs are mapped with your customer data.
    
    A check mark next to the DMO indicates that it's mapped correctly.
5. In Set Conditions, set the **Lookback Period**, which is how far back to look when evaluating a customer's engagement with a product category.
    
    Specify a value between 1 and 60 days.
6. In Product Categories, add the product categories to monitor for high engagement.
    1. Enter a category name.
    2. Click **Add**.
        
        Add up to 10 product categories. To change a category, select it, update the name in the **Edit Product Category** window, and click **Save**.
7. In High Engagement, set the minimum number of purchases per product category during the lookback period that's required to qualify for high engagement.
    
    Enter a value from 1 to 100.
8. In Manage Frequency, set the **Job Frequency** value and unit.
    
    Job frequency is how often the system checks for eligible customers and runs the trigger job. Specify a value in hours (1–23) or days (1–7). Triggers use data transforms, and each run consumes Data 360 credits, so a higher frequency (more runs) can increase your credit consumption. See [Billing Considerations for Data Transforms](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_transforms.htm&type=5&language=en_US).
9. In the Select Channels section, choose one or more channels to send trigger messages, such as Email, SMS or RCS, WhatsApp, or Mobile App Messaging.
    
    Make sure that the relevant channels are set up in the org.

After setup, marketers can use **New Product in High Engagement Category** as an automation event in flows. This event provides product and shopper context in the flow resource so marketers can notify shoppers about new products in the categories they engage with the most. Marketers can personalize messages with these fields: Engagement date, Individual ID, First Name, Last Name, Locale, Email Address, WhatsApp Number, SMS and RCS Number, Product SKU, Product Name, Product Image URL, Product Details Page URL, Product Category, and Product Subcategory.

- **[DMO Mappings for New Product in High Engagement Category Trigger](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_dmo_mappings_new_product_high_engagement_category_trigger.htm&release=264.0.0&type=5)**  
    For the new product in high engagement category trigger, map profile, engagement, product, catalog, and contact point DMOs with your customer data.