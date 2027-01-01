---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd2f333c7cd3f54df58c80cce185b98fd3e73e6b3b920a2fd3434bff1288b611
title: Custom Object Modeling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_custom_object_modeling.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_custom_object_modeling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 485d2b8d2c1a76676110cd79c36ce8adbeab843a5058b540f30527467eea362b
description: This section provides sample customizations in Consumer Goods offline mobile app that you can try hands-on by using Visual Studio Code based Modeler.
products:
  - Consumer Goods
release: "264"
---
# Custom Object Modeling

This section provides sample customizations in Consumer Goods offline mobile app that you can try hands-on by using Visual Studio Code based Modeler.

- **[Model and Expose a Salesforce Object on Consumer Goods Cloud Offline Mobile App](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_model_expose_custom_object.htm&release=264.0.0&type=5)**  
    During a store visit, sales reps review and collect data on the store displays and identify whether the displays belong to their company or to a competitor. To visualize and maintain the data on the store displays, create, model, and expose a custom card called Displays on the My Day cockpit of the mobile app by using the VS Code based Modeler. Extend the Display card definition to configure card visibility settings, include an info counter, and add a visual indicator to identify competitor displays.
- **[Details Page for a Display Record](https://help.salesforce.com/s/articleView?id=ind.show_details_screen_display_record_parent.htm&release=264.0.0&type=5)**  
    In Visual Studio Code based Modeler, configure a master and detail page linked to the Displays cockpit card. Add a button to launch a new page and show the list of display items on a parent or master page. Additionally, learn how to configure the app to open a details page and load the display item information when you tap a display item from the parent list.
- **[Master Detail Page Enhancements](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_master_detail_extn_show_master_details_enhancement_parent.htm&release=264.0.0&type=5)**  
    Use Visual Studio Code Based Modeler to customize the master page and include a search field and index bar for easy navigation. Configure a picklist for your offline mobile app. Set edit and visibility rights for objects. Create a wizard to add display records to the Display cockpit card. Define a validation check for empty name values for display records.
- **[Live Reports and Communication with Third-Party Apps](https://help.salesforce.com/s/articleView?id=ind.create_live_reports_and_communicate_with_third_party_apps.htm&release=264.0.0&type=5)**  
    Build and show charts on the Consumer Goods offline mobile app by using UIPluginV2 controls in Visual Studio Code-based Modeler. Also, create buttons that open other allowlisted apps from the offline mobile app.
- **[PDF Reporting and Sharing](https://help.salesforce.com/s/articleView?id=ind.pdf_reporting_and_sharing.htm&release=264.0.0&type=5)**  
    Use Visual Studio Code-based Modeler to create PDF reports for important sales data, such as product displays or order details. During store visits, sales reps use the Consumer Goods offline mobile app to record data, such as the manufacturer’s product displays, the competitors’ product displays, and orders received. Going through the captured data to find the right information takes much time and effort. So, Salesforce developers and customizers use Visual Studio Code-based Modeler to create contracts and handprint layouts to present the collected data in PDF reports. You can generate and share PDF reports on mobile devices and the simulator app.
- **[Sync Your Display Data](https://help.salesforce.com/s/articleView?id=ind.custom_sync_sync_display_data_with_named_queries.htm&release=264.0.0&type=5)**  
    Understand how to use named queries or named fetch trees to sync display records in the Consumer Goods (CG) offline mobile app. Create lookups to other objects and wizards to select different objects, and sync and show attachments to display records.
- **[Localize the Display Card](https://help.salesforce.com/s/articleView?id=ind.localize_display_cards.htm&release=264.0.0&type=5)**  
    To improve accessibility within the Consumer Goods Cloud offline mobile app and the desktop app, update the language settings and change the language in the display card. Localize the mobile app and the desktop app in your preferred language. You can also localize the date and number format, translate data such as activity details, and manage the picklist values in your preferred language. Here, we’re changing the language to German.