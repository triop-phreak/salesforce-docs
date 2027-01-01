---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cede4167d4e0c41096b7d0aa63d831d4613bcef93344a4955e93a537e05441e
title: Configure an Advertising Inventory Calendar
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_inventory_management_configure_inventory_calendar.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_inventory_management_configure_inventory_calendar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18fab6f6430653159bae8b0f4b2e8b2541ba4cd2b9b419906a81c49ab96ca2ea
description: Set up an advertising inventory calendar to ensure it's both efficient and accurate. This involves configuring the features in the JSON to establish a reliable system.
products:
  - Media
release: "264"
---
# Configure an Advertising Inventory Calendar

Set up an advertising inventory calendar to ensure it's both efficient and accurate. This involves configuring the features in the JSON to establish a reliable system.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Growth or Media Cloud- Advanced</td></tr></tbody></table>

Here's is an outline of the steps involved in the inventory calendar template configuration for media products.

- Specify a default calendar view, such as digital, print, or in-store.
- Specify the calendar duration, for example, daily or weekly.
- Set the unit type, for example, impressions for digital.
- Configure the ad space dimension, including fields for Product, Media Channel, Ad Space, and Creative.
- Specify the ad space capacity fields to track the number of Booked, Reserved, and Pitched slots.

- **[Advertising Inventory Calendar Setup with Ad Availability View Configuration](https://help.salesforce.com/s/articleView?id=ind.media_ad_inventory_management_configure.htm&release=264.0.0&type=5)**  
    Account executives, inventory managers, and campaign planners use the advertising inventory calendar to manage inventory slots for various products, and admins can configure the calendar to meet their specific requirements.
- **[Configure Filters on Advertising Inventory Calendar](https://help.salesforce.com/s/articleView?id=ind.media_ad_inventory_management_configure_filters.htm&release=264.0.0&type=5)**  
    Use filters to narrow down inventory data. Create the filter conditions with the Ad Availability View Configurations object, and assign different configurations to each template. For example, set a filter for location on an In-Store template, or for Ad Space Specification on a Digital one. Select the inventory slots you want to view on the grid using a persistent date range filter. View a default range from the current date to 90 days out.
- **[Configure Automatic Release of Inventory Slots](https://help.salesforce.com/s/articleView?id=ind.media_ad_inventory_management_configure_autorelease.htm&release=264.0.0&type=5)**  
    Set a configuration to automatically release reserved inventory slots, which are in On Hold status, after a defined period. This process makes the slots available for other opportunities. After the slots are released, your users get a notification.
- **[Configure Release Notifications](https://help.salesforce.com/s/articleView?id=ind.media_ad_inventory_management_configure_notifications.htm&release=264.0.0&type=5)**  
    Configure scheduled Apex jobs to create alerts for inventory slots nearing their expiration and to get notifications after those slots are automatically released.
- **[Configure Bulk Addition of Inventory Slots to Media Plans](https://help.salesforce.com/s/articleView?id=ind.media_ad_inventory_management_configure_bulk_add_slots.htm&release=264.0.0&type=5)**  
    Bulk add extends the Advertising Inventory Calendar so that planners can select multiple rows and cells. The feature uses the Advertising Inventory: Add Bulk Slots to Media Plan flow to validate the selected inventory and submit the line items for asynchronous processing.
- **[Required Picklist Values for Advertising Inventory Management](https://help.salesforce.com/s/articleView?id=ind.media_ad_inventory_management_picklist_values.htm&release=264.0.0&type=5)**  
    Add a set of picklist values are required for the advertising inventory management users to use the feature.
- **[Set a Default Advertising Inventory Calendar Template for Each User](https://help.salesforce.com/s/articleView?id=ind.media_ad_inventory_management_calendar_set_default_template.htm&release=264.0.0&type=5)**  
    Save time and improve workflow efficiency by customizing your default view for the advertising inventory calendar. Set your preferred template, such as Digital or Print, so that it loads automatically every time you open the calendar.
- **[Configure Available Actions on Past Inventory Slots](https://help.salesforce.com/s/articleView?id=ind.media_ad_inventory_management_configure_actions_past_slots.htm&release=264.0.0&type=5)**  
    Determine which actions remain available when users review historical inventory in read-only mode on the advertising inventory calendar. Make actions available on past dates by adding the showForPastSlots flag in custom settings.
- **[Configure Clickable Record Links in the Demand Details Panel](https://help.salesforce.com/s/articleView?id=ind.media_ad_inventory_management_configure_record_links.htm&release=264.0.0&type=5)**  
    Display Demand Details fields as clickable record links so users can go directly to records, such as accounts and opportunities. Specify which fields appear as clickable links in custom settings without writing custom code.
- **[Inventory Slot Data Points and Customizations](https://help.salesforce.com/s/articleView?id=ind.media_ad_inventory_management_learn_data_points.htm&release=264.0.0&type=5)**  
    The system uses specific data points to optimize pitches and reservations. The data points helps to meticulously assess campaign needs during proposal negotiations, and ensures that inventory can be tailored to meet a client's specific needs. You can also customize inventory slots by mapping them to ad space capacity fields, and add labels per your requirements. This customization allows you to tailor the inventory system to track and manage different types of ad space allocation, such as booked, reserved, and pitched slots.