---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86eb4ca4fe400250babedc6200df7e0ed77b71258a368365f7c2d9f370bf56b0
title: Edit Records Directly in the Data Table at Runtime
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_automate_flow_builder_screen_edit_data_table.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_screen_edit_data_table.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa8310957952d9419e2d9784fdd072bbaa217d9b74a8b72bffc13450166acbb4
description: Configure the Data Table component of a screen flow to support record editing at runtime. Previously read-only, the Data Table component now lets users modify values for specific field types. Confirmed changes are stored in the editedRows output parameter, making it easy to update records in Salesforce.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Edit Records Directly in the Data Table at Runtime

Configure the Data Table component of a screen flow to support record editing at runtime. Previously read-only, the Data Table component now lets users modify values for specific field types. Confirmed changes are stored in the editedRows output parameter, making it easy to update records in Salesforce.

**Where:** This change applies to Lightning Experience in Essentials, Pro Suite, Professional, Enterprise, Performance, Unlimited, and Developer editions.

**How:** In a screen flow, configure the Data Table component columns to allow editing.

![Account Name field configuration in Configure Columns of the Data Table](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/automate/rn_automate_flow_builder_screen_data_table_editing.png)

At flow runtime, users can update the supported record and apex field types. When editing a field, users click **Confirm** to apply changes or **Cancel** to revert to the last confirmed value. If multiple rows are selected, users can update all selected items.

![Data Table inline edit window with the Update 3 selected items option selected to apply changes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/automate/rn_automate_flow_builder_screen_data_table_edit_selected_items.png)

To save changes, use the Edited Rows output collection. For example, add an Update Records element after the screen and set it to use the records stored in {!YourDataTableName.editedRows}.

#### See Also

- [_Salesforce Help_: Flow Screen Input Component: Data Table](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screencmp_data_table.htm&type=5&language=en_US)