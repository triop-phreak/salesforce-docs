---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e29b4e5142e1320c4fa8da5ef6c55ac66eddce9701ffea3c5839c7dca7ab123c
title: Set Up Actionable List Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/actionable_segmentation_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b7d4099e3bff1084b75c881b73ad10876ae3c5a349c79f291ac5574f9266b86
description: Assign users the necessary permission sets, and enable Actionable Segmentation in your Salesforce org. Create actionable list definitions and configure them, and activate actionable list definitions.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up Actionable List Definitions

Assign users the necessary permission sets, and enable Actionable Segmentation in your Salesforce org. Create actionable list definitions and configure them, and activate actionable list definitions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Clouds that have Industry Sales Excellence and Query for Datapipelines User licenses</td></tr></tbody></table>

After activating the actionable list definitions, ensure that you create a Schedule-Triggered flow to refresh the datasets periodically.

- **[Assign Permission Sets for Actionable Segmentation](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_assign_permissions.htm&release=264.0.0&type=5)**  
    Give users access to use the Actionable Segmentation feature by assigning permission sets.
- **[Enable Actionable Segmentation](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_enable_feature.htm&release=264.0.0&type=5)**  
    To create and view actionable list definitions and lists, enable the Actionable Segmentation feature in Setup. After enabling this feature, you can create and activate actionable list definitions, and create actionable lists using these list definitions.
- **[Set Tab Visibility and Assign Object Permissions](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_tab_visibility.htm&release=264.0.0&type=5)**  
    To create, edit, and view actionable lists, set the tab visibility, and enable permissions for the Actionable List, Action List Member, and Actionable List Column objects.
- **[Create an Actionable List Definition](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_create_list_definition.htm&release=264.0.0&type=5)**  
    Create an actionable list definition by using Data Processing Engine that helps you transform data available in your Salesforce org and write back the transformation results as a new dataset.
- **[Select Default Visible Columns for Actionable Lists](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_select_columns.htm&release=264.0.0&type=5)**  
    The dataset associated with an actionable list definition contains records that you can use as a data source to create actionable lists. Select the fields from this dataset to be visible as default columns in the actionable list and set their display order.
- **[Set the Display Format for Actionable List Columns](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_display_format.htm&release=264.0.0&type=5)**  
    Set the format of dataset fields, and change the order in which these fields appear in actionable lists. The formatting and reordering capability helps list creators to visualize data easily.
- **[Configure Actionable List Member Statuses](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_configure_listmember_status.htm&release=264.0.0&type=5)**  
    You can configure list member status values to represent the status of client engagement activities planned for list members. For example, if a client engagement activity is to call list members, the various call status values are Successful, Failed, Busy, No-Answer, and Canceled. You can add these status values and icons that best represent these status values.
- **[Activate Actionable List Definitions](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_activate_list_definition.htm&release=264.0.0&type=5)**  
    Activate an actionable list definition so that it’s available for your business users to create an actionable list. You can activate an actionable list definition, only after the dataset is created successfully, and you have configured default visible columns and list member status values.
- **[Refresh Datasets Periodically Using Flows](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_refresh_datasets.htm&release=264.0.0&type=5)**  
    After you activate and run a data processing engine definition, a dataset is created and saved in a shared space in CRM Analytics. To ensure the dataset is refreshed periodically so that it contains the latest records, run the data processing engine definition using a Schedule-Triggered flow.
- **[Delete Actionable List Definitions](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_delete_definition.htm&release=264.0.0&type=5)**  
    Delete inactive actionable list definitions that you aren’t using. Before you delete a definition, make sure that it’s not used by any actionable list.
- **[Track API Call Usage and License Validity for Queries for DataPipelines](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_track_apicalls.htm&release=264.0.0&type=5)**  
    To ensure a smooth actionable list creation experience, monitor the Queries for DataPipelines API call usage and Query for Datapipelines User license validity on the Actionable Segmentation Settings page.
- **[Set Actionable List Status Values](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_set_list_status.htm&release=264.0.0&type=5)**  
    Review the default status values available for an actionable list, delete status values that the list creators don’t need, and set up new values that suit the business needs.
- **[Move Actionable Segmentation Data](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_migrate_data.htm&release=264.0.0&type=5)**  
    Review these points before you move Actionable Segmentation data, its related records, and setup from sandbox to production and vice versa.
- **[Troubleshoot Actionable Segmentation Issues](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_troubleshoot_issues.htm&release=264.0.0&type=5)**  
    Can’t seem to get Actionable Segmentation working for you? To resolve issues with Actionable Segmentation, try these solutions.