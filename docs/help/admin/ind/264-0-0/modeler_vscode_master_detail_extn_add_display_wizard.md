---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28f95cbb51ec49c860ce8a58fb86c9bcb36a4e704b2f5d70106b314f524069a1
title: Wizard to Add Display Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_master_detail_extn_add_display_wizard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_master_detail_extn_add_display_wizard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23cabeb6c04bf94e375601c00200cc105d33dc09d2c4023304434e6a9768ff12
description: Sales reps need to add display items on the go during store visits. Use Visual Studio Code based Modeler to integrate an Add wizard to the master-detail page of the Consumer Goods Cloud offline mobile app. Create a UI contract for the wizard and define its process flow. Then, configure the wizard in the master-detail process to show the add button on the master-detail page of the offline mobile app.
products:
  - Consumer Goods
release: "264"
---
# Wizard to Add Display Records

Sales reps need to add display items on the go during store visits. Use Visual Studio Code based Modeler to integrate an Add wizard to the master-detail page of the Consumer Goods Cloud offline mobile app. Create a UI contract for the wizard and define its process flow. Then, configure the wizard in the master-detail process to show the add button on the master-detail page of the offline mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled</td></tr></tbody></table>

- **[Create UI and Process Contracts](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_master_detail_extn_create_ui_process_contracts_for_wizard.htm&release=264.0.0&type=5)**  
    Use Visual Studio Code based Mdoeler to add a UI contract for the wizard and define its process flow.
- **[Configure an Add Button to the Master Detail Page](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_master_detail_extn_configure_add_button_on_master_detail_page.htm&release=264.0.0&type=5)**  
    Use Visual Studio Code based Modeler to add a button on the Master Detail dialog and trigger an event to open the Add Display wizard. When a user taps the Create button on the user interface, the Master-Detail process starts the Create wizard.
- **[Configure Access Rights to Save Display Record Changes](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_master_detail_extn_configure_access_rights_to_save_display_changes.htm&release=264.0.0&type=5)**  
    When a sales rep saves a modified display record, to ensure that the changes made to the Display object are persisted and updated in the database, in Visual Studio Code based Modeler, mark the Display object as dirty and define the edit and access rights of the Display object.
- **[Add Display Record Created with the Wizard to the Master List](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_master_detail_extn_add_displays_from_wizard_to_master_list.htm&release=264.0.0&type=5)**  
    After you create display records with the wizard, use Visual Studio Code based Modeler to add and append the new display records to the parent list of displays. We do this by adding and configuring the myAddItem method.
- **[Create a Display Record to Test the Add Wizard](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_master_detail_extn_create_display_with_add_wizard.htm&release=264.0.0&type=5)**  
    Test the Create wizard for displays in Visual Studio Code based Modeler. Add a display record using the workflow configured on the Add Display page. Verify that the new display record appears in the master display list.
- **[Configure Sales Org for New Display Records](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_master_detail_extn_configure_sales_org_for_new_displays.htm&release=264.0.0&type=5)**  
    Use Visual Studio Code based Modeler to set a sales organization for new display records to ensure that all data is accurate, consistently organized and categorized, making it easier for sales reps to access and manage information effectively. Sales reps can quickly locate the relevant display data without having to manually input the sales org each time.