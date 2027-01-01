---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f65a1b7e4885ede6407d1b1374cd73f1521666c727cfb5b96f0e42e98b126c77
title: Details Page for a Display Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/show_details_screen_display_record_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.show_details_screen_display_record_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4acc369e0a3f0b7ad3b9dd33feb1b7996be0d9acea44b574aee1939c4a11003
description: In Visual Studio Code based Modeler, configure a master and detail page linked to the Displays cockpit card. Add a button to launch a new page and show the list of display items on a parent or master page. Additionally, learn how to configure the app to open a details page and load the display item information when you tap a display item from the parent list.
products:
  - Consumer Goods
release: "264"
---
# Details Page for a Display Record

In Visual Studio Code based Modeler, configure a master and detail page linked to the Displays cockpit card. Add a button to launch a new page and show the list of display items on a parent or master page. Additionally, learn how to configure the app to open a details page and load the display item information when you tap a display item from the parent list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled</td></tr></tbody></table>

Prerequisite

Create the Displays custom card in the Your Day cockpit.

![Image shows the parent list and details pages of display record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_master_detail_parent.png)

- **[Show All Displays on a New Page](https://help.salesforce.com/s/articleView?id=ind.show_all_displays_on_new_screen.htm&release=264.0.0&type=5)**  
    To launch a new screen that shows a scrollable list of all the display record, add a button with icon to the Display cockpit card and assign action to the button. The section of the screen that shows the compilation of displays is the master list or parent list.
- **[View Display Information on the Details Page](https://help.salesforce.com/s/articleView?id=ind.view_display_info_on_details_screen.htm&release=264.0.0&type=5)**  
    Create a Details page by using the master-detail pattern and link the page to a cockpit card button.
- **[Open Display Record Detail From Cockpit Card](https://help.salesforce.com/s/articleView?id=ind.open_display_record_detail_from_cockpit_card.htm&release=264.0.0&type=5)**  
    Sales reps can tap a display record on the cockpit card and launch the display detail page directly on a master detail screen. For example, when you tap the Summer Sale Dump Bin display on the Display cockpit card, the app opens the matching record in the master list and shows its details.