---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a10c7632af0b0da4717cd1fe072b026ad3451cb9049aa839f53cd3fa63c0d7d3
title: Master Detail Page Enhancements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_master_detail_extn_show_master_details_enhancement_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_master_detail_extn_show_master_details_enhancement_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c44a3f6f899fc5e4e5c624b9e8c0a8a942756ad790b625fe8a435d0911f9104c
description: Use Visual Studio Code Based Modeler to customize the master page and include a search field and index bar for easy navigation. Configure a picklist for your offline mobile app. Set edit and visibility rights for objects. Create a wizard to add display records to the Display cockpit card. Define a validation check for empty name values for display records.
products:
  - Consumer Goods
release: "264"
---
# Master Detail Page Enhancements

Use Visual Studio Code Based Modeler to customize the master page and include a search field and index bar for easy navigation. Configure a picklist for your offline mobile app. Set edit and visibility rights for objects. Create a wizard to add display records to the Display cockpit card. Define a validation check for empty name values for display records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled</td></tr></tbody></table>

- **[Prerequisites](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_master_detail_extn_prerequisites.htm&release=264.0.0&type=5)**  
    Before you add enhancements to the master and detail pages to Display, install and set up the Consumer Goods Cloud managed package and other apps. Next, create the Displays custom card in the Your Day cockpit and add the detail layout.
- **[Add Search and Index to Display List](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_master_detail_extn_add_search_index_to_displays_info.htm&release=264.0.0&type=5)**  
    Configure search settings for the master list and add an index bar to the UI contract for quick navigation through the list.
- **[Show Display Records as a Picklist](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_master_detail_extn_show_displays_as_picklist.htm&release=264.0.0&type=5)**  
    Set up a picklist for the display records so that sales reps can quickly select a display type. Use Visual Studio Code based Modeler to create a domain and picklist for Display. Then, link them with a picklist mapping.
- **[Set Edit Restrictions to Competitor Displays](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_master_detail_extn_set_edit_rights_competitor_displays.htm&release=264.0.0&type=5)**  
    You can set the Competitor Display control as read-only on the mobile app if you don’t want the sales reps to modify the competitor flag setting in display records. Add a SetEARights method to the Display business object and call it in the afterLoadAsync method.
- **[Wizard to Add Display Records](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_master_detail_extn_add_display_wizard.htm&release=264.0.0&type=5)**  
    Sales reps need to add display items on the go during store visits. Use Visual Studio Code based Modeler to integrate an Add wizard to the master-detail page of the Consumer Goods Cloud offline mobile app. Create a UI contract for the wizard and define its process flow. Then, configure the wizard in the master-detail process to show the add button on the master-detail page of the offline mobile app.
- **[Show Error for Empty Display Name Value](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_master_detail_extn_show_error_for_empty_display_name.htm&release=264.0.0&type=5)**  
    Use Visual Studio Code based Modeler to add a validation in the offline mobile app to check that the display name field isn’t empty.