---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 404448bc28a2b3148c5ca0e72b99b6c1b5da6f34eb3e0a47ba4222945546554f
title: Generate CSV Data Import Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/generate_csv_data_import_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.generate_csv_data_import_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0486a6481f40f76f0fab1faef6069f2ea3dbd8c3f51f3997a2df69f536ba4afc
description: Generate and download a comma-separated values (CSV) template file for your data import. The template includes the required object headers, which help you map your data to the correct Salesforce object fields and prevent import errors.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Generate CSV Data Import Template

Generate and download a comma-separated values (CSV) template file for your data import. The template includes the required object headers, which help you map your data to the correct Salesforce object fields and prevent import errors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d285e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d285e54 ">To import CSV data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d285e54 ">Basic CSV Data Import</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select the **CSV File Import** app.
    
    If you don’t see the CSV File Import app, change the profile settings to [make the CSV file import option visible in existing orgs](https://help.salesforce.com/s/articleView?id=ind.change_default_settings_csv_file.htm&release=264.0.0&type=5 "Even after you assign a permission set to users, the CSV File Import tab sometimes remains hidden by default in existing orgs. Salesforce admins must manually adjust settings to make this option visible to the users.").
2. Click **Generate Import Template**.
3. In the Generate Import Template window, click **Start**. You can select **Don't show this message again** to skip this screen in the future.
4. Search and select the Salesforce object for which you want to generate the import template. For example, search for Account and select it from the list.
5. Click **Generate & Download**.
    
    A CSV template file for the selected object is downloaded to your device. Open the file, add data under the column headers, and then import it back when it’s ready.