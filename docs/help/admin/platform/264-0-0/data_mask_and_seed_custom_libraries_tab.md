---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54ad1df7ee363aea16e6c4aa5f7ec03a3e7367177651db1745ca6064a1ed5b18
title: Custom Libraries Tab
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_mask_and_seed_custom_libraries_tab.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_custom_libraries_tab.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ddd6fabdd80007ad20b21f603f4ae3ed027f8cf93c094c0028537bd917623150
description: Use the Custom Libraries tab to view, create, edit, activate, and delete custom libraries for masking policies.
products:
  - Salesforce Platform
release: "264"
---
# Custom Libraries Tab

Use the Custom Libraries tab to view, create, edit, activate, and delete custom libraries for masking policies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Starter Suite</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Salesforce Data Mask add-on license.</td></tr></tbody></table>

The Custom Libraries page displays all the custom libraries for either a sandbox or your production org (the All Custom Libraries view). To access the Custom Libraries page, select the Custom Libraries tab from the Data Mask & Seed app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_note.png)

Note Data Mask & Seed and the Data Mask managed package share all custom libraries. Custom libraries created using either one of these apps are listed and available for use in the custom libraries page of the other app.

When no custom libraries are currently defined for the sandbox/production org, the page displays empty. Each custom library is a collection of user-defined values, such as text strings or email addresses, that you can use in a masking policy to mask field data. For details, see [Custom Libraries Overview](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_custom_libraries_overview.htm&release=264.0.0&type=5 "Custom libraries are user-defined collections of values that you can use to mask text or email fields in a masking policy.").

For each listed custom library, the UI presents the following columns of information, as available, from left to right:

- Name - you can click the name to open the custom library page. The displayed custom library is in view-only mode.
- Description
- Type - either User Defined (created by you or another admin), or Out-of-the-Box (provided by Salesforce)
- Content Type - either Email, or String
- Active - the selected checkbox identifies that the custom library is activated for use
- Last Modified Date - in the format MM/DD/YYYY, HH:MM AM/PM
- Last Modified By - user name
- The far right column of each listed custom library presents a down-arrow. Clicking it displays the following menu of task options:
    - Edit - opens the Edit custom library dialog. In the dialog, you can update the library’s name, description, or both of these fields
    - Delete - opens the Delete Custom Library dialog. You can delete the custom library mentioned in the dialog
    - Clone - opens the New Custom Library dialog to clone this listed custom library. For details, see the Clone description in the Page Ribbon section below
    - Activate/Deactivate - the presented option depends on the current Active state of the custom library. Use this option either to activate a currently inactive library or to deactivate a currently active library

In the Custom Libraries page, click on a custom library name to open the custom library page.

## Page Ribbon

Across the top of every custom library page is the page’s ribbon. The ribbon displays the following info and provides the following UI utilities:

- The custom library name
- Description: The description of the custom library, if provided
- Type: The type of custom library, which is User Defined
- Content Type: The content type of the library’s info entries, either Email, or String
- Active: When checkbox is selected, the custom library is activated and available for selection in masking policies. When checkbox is cleared, the library is inactive and unavailable for selection in policies.
- Edit: This button opens the Edit custom library dialog. In the dialog, you can update the library’s name, description, or both of these fields
- Delete: This button opens the Delete Custom Library dialog. You can delete the custom library mentioned in the dialog
- Clone: This button opens the New Custom Library dialog. For the cloning of the source custom library, you must enter a different name for the new custom library. You can update the description, the content type, or both of these fields. The source custom library’s info entries, Type, and Active status are copied into the new (cloned) custom library. The UI opens the new custom library page in view-only mode
- Down-arrow: This button opens a menu presenting either one of the following options (the presented option depends on the library’s current activation state):
    - Activate - select this option to activate a currently inactive library
    - Deactivate - select this option to deactivate a currently active library

## Manage Library Area

The Manage Library area of every custom library page provides the following UI utilities:

- Add Values Manually field: Enter each info entry that you want to add into the custom library
- Quick Find field: Enter characters to search the library for matching values. The search is case sensitive and matches from the start of each value (prefix search only).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_note.png)
    
    Note This field doesn’t display when the library is empty of values
- Add button: Click to add the info entry, provided in the Add Value Manually field, into the custom library
- Delete All link: Click to delete all info entries from the custom library
- Save Library Settings/Edit Library Settings button: When the custom library page is in view-only mode, this button displays Edit Library Settings. When the page is in Edit mode, the button displays Save Library Settings. Select the button to toggle between its functional modes.
- Create with Einstein button: Click to work with Salesforce’s Einstein utility to generate values and add them to a custom library

#### See Also

- [Working with Custom Libraries](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_using_custom_libraries.htm&release=264.0.0&type=5 "Define new custom libraries, and edit existing custom libraries.")