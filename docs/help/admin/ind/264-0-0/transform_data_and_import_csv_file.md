---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f12fe34733894895b37d9186295899c6ca71d07f2c91efdec6e982bd9418225
title: Import CSV Data into Multiple Salesforce Objects Simultaneously
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/transform_data_and_import_csv_file.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.transform_data_and_import_csv_file.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 485ae443f9bfd21c2f1dec53dbcdbb356690934dac7e126cf34a1092b925c693
description: Use the advanced CSV data import feature to import data into multiple Salesforce objects in a single process. Perform complex data transformations on the CSV file, and then import the transformed data into one or more Salesforce objects. You can insert, update, or upsert data into Salesforce objects.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Import CSV Data into Multiple Salesforce Objects Simultaneously

Use the advanced CSV data import feature to import data into multiple Salesforce objects in a single process. Perform complex data transformations on the CSV file, and then import the transformed data into one or more Salesforce objects. You can insert, update, or upsert data into Salesforce objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.csv_data_management_permissions_and_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for CSV Data Management. Then, learn how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d831e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d831e67 ">To import CSV data by using DPE:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d831e67 ">Advanced CSV Data Import</td>

          </tr>
        </tbody>
      </table>

Before you use the advanced CSV data import feature to import CSV data into Salesforce, you must create a Data Processing Engine (DPE) definition, add DPE nodes and input variables. See [Configure Data Processing Engine Definition.](https://help.salesforce.com/s/articleView?id=ind.configure_dpe_to_use_advanced_csv.htm&release=264.0.0&type=5 "Create a Data Processing Engine (DPE) definition, add DPE nodes and input variables to the DPE definition. Then, activate the DPE definition to use it for the advanced CSV import feature.")

1. From the App Launcher, find and select the **CSV File Import** app.
    
    If you don’t see the CSV File Import app, change the profile settings to [make the CSV file import option visible in existing orgs](https://help.salesforce.com/s/articleView?id=ind.change_default_settings_csv_file.htm&release=264.0.0&type=5 "Even after you assign a permission set to users, the CSV File Import tab sometimes remains hidden by default in existing orgs. Salesforce admins must manually adjust settings to make this option visible to the users.").
2. Click **Import using Data Processing Engine (DPE)**.
3. Click **Upload CSV File**.
    
    When you upload the file, the file size and preview of the first ten rows are available.
4. From the Select the DPE Definition search list, select the DPE definition that you configured to use as the schema to import the CSV data.
5. Click **Start Import**.

After the import process is complete, check the import logs.

- **[Configure Data Processing Engine Definition](https://help.salesforce.com/s/articleView?id=ind.configure_dpe_to_use_advanced_csv.htm&release=264.0.0&type=5)**  
    Create a Data Processing Engine (DPE) definition, add DPE nodes and input variables to the DPE definition. Then, activate the DPE definition to use it for the advanced CSV import feature.