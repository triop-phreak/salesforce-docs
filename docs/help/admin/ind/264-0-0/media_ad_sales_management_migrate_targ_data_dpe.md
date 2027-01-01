---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b7117b03f982d7a42e24359e057274e7847717a3422a2fcaf05c82fd45d6f4f
title: Configure and Import Media Targeting Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_migrate_targ_data_dpe.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_migrate_targ_data_dpe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef295cfed16d89e41d1d06c1a955c430ed218b939a14a4cd4687ea55e0cd9868
description: To migrate your targeting data, clone the Data Processing Engine templates and import your CSV files. Because the import process is asynchronous, Salesforce sends a notification when the import is complete.
products:
  - Media
release: "264"
---
# Configure and Import Media Targeting Data

To migrate your targeting data, clone the Data Processing Engine templates and import your CSV files. Because the import process is asynchronous, Salesforce sends a notification when the import is complete.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76146e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76146e58 ">To import targeting data by using Data Processing Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76146e58 ">
              <p>Media Cloud Designer</p>
              <p style="margin-bottom:0;">Advanced CSV Data Import</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, create the CreateTargetingDataCSVTemplate.csv and the AssignTargetingDataCSVTemplate.csv files with the required headers and targeting data, and save it on your system. See [CSV Header Files for Targeting Data Migration](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_migrate_targ_data_dpe_csv.htm&release=264.0.0&type=5 "Migrate your targeting data into Media Cloud by using two Data Processing Engine templates that handle the end-to-end setup of your targeting hierarchy. The first template, Create Media Targeting Categories, Segments And Values, imports your foundational targeting data by creating Ad Target Category, Ad Target Category Segment, and Ad Target Segment Value records from a single CSV file. When your targeting records exist in the org, the second template, Map Targeting With Product, Classification And Media Type, associates those records with your products, product classifications, and media types by creating Ad Available Target Segment, Ad Available Target Segment Value, and Ad Product Default Target Value records. Together, these templates eliminate the need for manual record creation and reduce the time required to set up complex targeting configurations for your media catalog.").

1. From Setup, in the Quick Find box, enter Data Processing Engine, and then select **Data Processing Engine**.
2. Select the media targeting templates from the list view.
3. Click **Save As** to create a cloned version with a unique name.
4. Click **Activate** on your cloned version.
5. From the App Launcher, find and select **CSV File Import**.
6. Click **Import Using DPE Template**.
7. Upload your populated CSV files, and select your activated Data Processing Engine template from the dropdown list.
8. Click **Start Import**.