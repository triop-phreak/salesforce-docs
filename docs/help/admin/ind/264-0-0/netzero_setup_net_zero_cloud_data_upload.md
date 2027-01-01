---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57b2a50df4eb908a4e2b954d5dc5da56e7c240af5a44c5366d158bab9f4bbd18
title: Set Up Net Zero Cloud Data Upload
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_net_zero_cloud_data_upload.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_net_zero_cloud_data_upload.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f157240e699807bdd889e49f575040e2e8e9395616615a872af02c5d2cdc25c
description: Configure permission sets and flows to let users upload Net Zero Cloud data for carbon accounting, waste footprints, water management, or social and governance reports.
products:
  - Net Zero
release: "264"
---
# Set Up Net Zero Cloud Data Upload

Configure permission sets and flows to let users upload Net Zero Cloud data for carbon accounting, waste footprints, water management, or social and governance reports.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19560e78">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19560e78 ">To create profiles and permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19560e78 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19560e78 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19560e78 ">Assign Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19560e78 ">To create users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19560e78 ">Manage Internal Users</td>

          </tr>
        </tbody>
      </table>

1. To use Received Documents for uploading documents and processing them, assign users the Intelligent Document Workspace User permission set.
2. To download a CSV template file, add data to the file, and upload the data to Net Zero Cloud, assign a user the Download CSV Template and Upload Data system permission in the Net Zero Cloud Manager permission set.
3. Set up a screen flow to load data from a CSV file to Net Zero Cloud objects by using Flow Builder.
    
    See [Automate Net Zero Cloud Data Uploads](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_automate_net_zero_cloud_data_uploads.htm&release=264.0.0&type=5 "Set up a screen flow to load data from a CSV file to Net Zero Cloud objects by using Flow Builder. You can also create a scheduled flow.").
4. Set up a reference to the target object name that’s used to convert the CSV file data into records.
    
    See [Let Users Reference the Target Object When Uploading Documents](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_let_users_reference_target_object_when_uploading_documents.htm&release=264.0.0&type=5 "Make it easy to reference the target object name that’s used to convert the CSV file data into records.").

If the permission or permission set isn't available in your org, contact your account executive.

- **[Automate Net Zero Cloud Data Uploads](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_automate_net_zero_cloud_data_uploads.htm&release=264.0.0&type=5)**  
    Set up a screen flow to load data from a CSV file to Net Zero Cloud objects by using Flow Builder. You can also create a scheduled flow.
- **[Let Users Reference the Target Object When Uploading Documents](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_let_users_reference_target_object_when_uploading_documents.htm&release=264.0.0&type=5)**  
    Make it easy to reference the target object name that’s used to convert the CSV file data into records.

#### See Also

- [Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&type=5&language=en_US)