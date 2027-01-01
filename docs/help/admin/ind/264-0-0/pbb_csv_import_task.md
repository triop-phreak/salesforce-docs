---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4081ecae33be00ad46e0f77ffce4ce6c29b78913dd56bee28de4a34987f0734
title: Import Data From a .CSV File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pbb_csv_import_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pbb_csv_import_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cee2c9d87a91d4282210a4ce8b402b3ed67c5b41f5df6770793c83bbdaa4ad63
description: Import data from a .csv file into a target object. Use this data to calculate supplier component forecasts, but only after you run data processing engine templates.
products:
  - Manufacturing
release: "264"
---
# Import Data From a .CSV File

Import data from a .csv file into a target object. Use this data to calculate supplier component forecasts, but only after you run data processing engine templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74469e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74469e69 ">To import a CSV file into a manufacturing program:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74469e69 ">Program Based Business permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, in the Quick Find box, enter Manufacturing Program and then select **Manufacturing Program**.
2. To create a manufacturing program, click **New** .
3. To import data from a .csv file into a target object (either Manufacturing Program Forecast Fact or Manufacturing Program Variant Forecast Fact), on the Manufacturing Program tab, click **Import CSV File**.
    
    Create or update forecast records for program forecasts, and for product variant forecasts, by using either the Add Records or Add and Update Records option.
    
    ![Import CSV file](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/238_mfg_import_csv.png)
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_warning.png)
    
    Warning Ensure that the CSV files you're uploading for the manufacturing program and manufacturing program variants don't contain duplicate period IDs for the same set of dimension hierarchy records. For example, for a manufacturer FastCars, for Chennai location and AutoX product, you can’t have more than one record with the same period ID.
4. Save your work.

- **[View the Import Status of a .CSV File](https://help.salesforce.com/s/articleView?id=ind.pbb_received_document_task.htm&release=264.0.0&type=5)**  
    CSV file upload is an asynchronous process. Whenever a user uploads a .csv file, the system creates a Received Document record. By default, the name of the Received Document is same as the name of the file that the user uploaded.