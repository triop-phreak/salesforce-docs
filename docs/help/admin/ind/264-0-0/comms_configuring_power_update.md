---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fad16509f7568b0a8f5ec6da2d4f400c263100918a04e55817039ca8e5678091
title: Configuring Power Update
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configuring_power_update.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configuring_power_update.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 219b5b09ba4785ed9e5201115c8623694dda1083a6890f871e51facfe026de7f
description: Use Power Update to edit multiple line items at one time. When products are added to the cart, line items are created. When a bundle is added to a cart, the parent and child products are independent line items.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configuring Power Update

Use Power Update to edit multiple line items at one time. When products are added to the cart, line items are created. When a bundle is added to a cart, the parent and child products are independent line items.

Starting from a line item or its fields, Vlocity can look up any other fields using the lookup relationship. For example, from a line item, you can look up a price book entry. From the price book entry, you can look up the product table and the product name field.

You can access Power Update settings from the Vlocity CMT Administration tab. Power Update settings are also located in the Field Settings custom setting.

To use Power Update, you must create specific field settings that include the following information:

- The Power Update panel in which the field appears
- The name of the field to edit, to use as a filter, or to display
- The name of the CPQ object, usually Opportunity, Order, or Quote

If there is an incorrect field setting, the Power Update user interface will not be available.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Power Update is not compatible with Industries Cart.

To configure Power Update settings from the Vlocity CMT Administration tab:

1. On the Vlocity CMT Administration tab, click **Power Update**.
2. You can now create any of the following settings:
    
    - Display fields are the column names in the Power Update Records panel. To create display fields, see [Create Power Update Display Fields](https://help.salesforce.com/s/articleView?id=ind.comms_create_power_update_display_fields.htm&release=264.0.0&type=5 "Display fields are the column names in the Power Update Records panel. In the images below, each of the column names in the Records panel corresponds to the fields in the Power Update Display Fields tab.").
    - Query fields are the picklist options in the Power Update Query panel. To create query fields, [Create Power Update Query Fields](https://help.salesforce.com/s/articleView?id=ind.comms_create_power_update_query_fields.htm&release=264.0.0&type=5 "Query fields are the picklist options in the Power Update Query panel. In the images below, each of the picklist values in the Query panel corresponds to the fields in the Power Update Query Fields tab.").
    - Update fields are the picklist options in the Power Update Edit panel. To create update fields, [Create Power Update Update Fields](https://help.salesforce.com/s/articleView?id=ind.comms_create_power_update_update_fields.htm&release=264.0.0&type=5 "Update fields are the picklist options in the Power Update Edit panel. In the images below, each of the picklist values in the Edit panel corresponds to the fields in the Power Update Update Fields tab.").

- **[Create Power Update Display Fields](https://help.salesforce.com/s/articleView?id=ind.comms_create_power_update_display_fields.htm&release=264.0.0&type=5)**  
    Display fields are the column names in the Power Update Records panel. In the images below, each of the column names in the Records panel corresponds to the fields in the Power Update Display Fields tab.
- **[Create Power Update Query Fields](https://help.salesforce.com/s/articleView?id=ind.comms_create_power_update_query_fields.htm&release=264.0.0&type=5)**  
    Query fields are the picklist options in the Power Update Query panel. In the images below, each of the picklist values in the Query panel corresponds to the fields in the Power Update Query Fields tab.
- **[Create Power Update Update Fields](https://help.salesforce.com/s/articleView?id=ind.comms_create_power_update_update_fields.htm&release=264.0.0&type=5)**  
    Update fields are the picklist options in the Power Update Edit panel. In the images below, each of the picklist values in the Edit panel corresponds to the fields in the Power Update Update Fields tab.
- **[Configure Power Update Settings](https://help.salesforce.com/s/articleView?id=ind.comms_configure_power_update_settings.htm&release=264.0.0&type=5)**  
    You configure Power Update settings from the Field Settings custom setting.
- **[Use Power Update](https://help.salesforce.com/s/articleView?id=ind.comms_t_use_power_update_151257.htm&release=264.0.0&type=5)**  
    In the review cart, click the **Power Update** button to open the Power Update Visualforce page, which has three panels.
- **[Use Apex Jobs in Power Update](https://help.salesforce.com/s/articleView?id=ind.comms_use_apex_jobs_in_power_update.htm&release=264.0.0&type=5)**  
    The DefaultPowerUpdateJobThreshold custom setting controls when an Apex job handles a Power Update operation. By default, if there are 200 or more line items, Power Update uses an Apex job. You can change the threshold for when to use an Apex job in Power Update.
- **[Split Line Items](https://help.salesforce.com/s/articleView?id=ind.comms_split_line_items.htm&release=264.0.0&type=5)**  
    Power Update also includes the ability to split one line item with a quantity greater than one into multiple line items. The StrictSplitModeEnabled custom setting controls how items can be split.
- **[Configure Line Item Splitting](https://help.salesforce.com/s/articleView?id=ind.comms_configure_line_item_splitting.htm&release=264.0.0&type=5)**  
    You can split line items in Power Update. The StrictSplitModeEnabled setting controls how items can be split.