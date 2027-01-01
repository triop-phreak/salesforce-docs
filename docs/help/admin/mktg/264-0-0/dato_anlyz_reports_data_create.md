---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd2b6f665238340c40ac8da0f1ba5090f6c33452d39c1dd759b1d01d8bcb3dfc
title: Create a Data Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_anlyz_reports_data_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_anlyz_reports_data_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64d05167d0c7c018d4a2df3dcde25fd5857bc70a1680dcb2a1cabc469c6b87ad
description: A data report is based on the data that exists in your workspace. You can save it as an Excel, CSV, TSV, or TXT file.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a Data Report

A data report is based on the data that exists in your workspace. You can save it as an Excel, CSV, TSV, or TXT file.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d44362e38">REQUIRED USER ROLE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d44362e38 ">To create and manage reports </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44362e38 ">Admin or Power User</td>

          </tr>
        </tbody>
      </table>

1. On the **Analyze & Act** tab, click **Reports** in the left panel.
2. Click the plus (**+**) icon.
3. Enter the general information:
    1. Name the report, and select the export format. To pull your data into BigQuery, select **CSV**.
    2. For **Purge Report History**, enter the number of days after which the report is deleted. For example, if you enter 30, the report’s history is deleted after 30 days.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
        
        Note The default maximum number of days you can use the history is 180 days.
    3. Optionally, select **Include the Description in the report**.
4. Configure the report:
    1. Select the time period that you want to pull data from or enter a custom date.
    2. Select the measurements you want pulled into the report, for example, email sends. You can select up to 100 measurements.
    3. Select the dimensions you want pulled into your report, for example, send date. You can select up to 80 dimensions.
    4. Depending on the format that you select, you can choose how to sort the data.
    5. (Optional) To apply a filter to the report, click **Add Filters**.
5. (Optional) Add Advanced Report settings:
    1. Assign the report a different name from the one you entered in the General section. For example, you could create a general name for a report familiar to an admin role, but give the extracted report a different name for the recipient of this report. You can also add tags in the report file name field. For example, {DATA\_START\_DATE} and {DATA\_END\_DATE} automatically enter the report’s start and end dates to the report name.
    2. To include headers in the report, select **Headers**.
    3. To split the pages when exporting, select an option from the **Split Files By** dropdown menu.
    4. To create a unique encryption key to encrypt and decrypt your files, select **GPG Encryption**.
    5. Define how to display unrelated measurements.
    6. To only retrieve data created or updated during the selected time range, select **Retrieve By Update Date**. Selecting this option replaces the date range defined in the Configuration section.
6. Define scheduling and delivery methods for the report.

- **[Unrelated Measurements in Data Reports](https://help.salesforce.com/s/articleView?id=mktg.dato_anlyz_reports_data_unrelated.htm&release=264.0.0&type=5)**  
    When you query entities from different data types with different measurements that are unlinked in the platform, unrelated measurements appear in your report. For example, a report pulling Ads data— Impressions and a measurement that isn’t in the Ads data type—visits, results in unrelated measurements in your report.