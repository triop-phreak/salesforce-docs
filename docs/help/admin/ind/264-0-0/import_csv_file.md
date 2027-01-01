---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd9086446ea92fdada23e01d190d2e3445c40aacd075d3231286b25f46d02ca7
title: Import CSV Data into a Single Salesforce Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/import_csv_file.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.import_csv_file.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 209d1e31e68d31105f758d330168477ee6cede430fbbede9675580e91d87df70
description: Use the basic CSV data import feature to import the CSV data into a single Salesforce object at a time. You can insert, update, or upsert data into Salesforce objects.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Import CSV Data into a Single Salesforce Object

Use the basic CSV data import feature to import the CSV data into a single Salesforce object at a time. You can insert, update, or upsert data into Salesforce objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.csv_data_management_permissions_and_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for CSV Data Management. Then, learn how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d968e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d968e67 ">To import CSV data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d968e67 ">Basic CSV Data Import</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select the **CSV File Import** app.
    
    If you don’t see the CSV File Import app, change the profile settings to [make the CSV file import option visible in existing orgs](https://help.salesforce.com/s/articleView?id=ind.change_default_settings_csv_file.htm&release=264.0.0&type=5 "Even after you assign a permission set to users, the CSV File Import tab sometimes remains hidden by default in existing orgs. Salesforce admins must manually adjust settings to make this option visible to the users.").
2. Click **Import**.
3. Click **Upload CSV File**.
    
    When you upload the file, the file size and preview of the first ten rows become available.
4. Click **Next**.
5. Select the Salesforce object that you want to import the CSV file data to.
6. Select the import type and click **Next**.
    
    The default mappings appear. If the columns in the CSV file are identical to the field names in the object, they’re automapped.
7. Map the columns of the CSV file with the corresponding fields of the Salesforce object.
    
    To save the mapping for future use, select **Save mapping configuration**. The data from the CSV column is imported into the mapped column of the selected Salesforce object.
8. To use a saved mapping configuration, select **Use a saved mapping configuration** and select the configuration file.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-csv_data_import-264-0-0-production-enus/527f65f2-28cd-446b-8276-8884cc3ad2dc/images/icon_note.png)
    
    Note You can modify the mappings for the columns, and to save the mapping for future use, select **Save mapping configuration**.
9. Click **Next**.
10. Click **Import**.

After the import process is complete, check the import logs.