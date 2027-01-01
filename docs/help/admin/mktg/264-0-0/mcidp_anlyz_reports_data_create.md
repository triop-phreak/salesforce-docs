---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe2204921e070604587b751dc5281b0d33740af10efb5f9418095f39ef1c887d
title: MDP Create a Data Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_anlyz_reports_data_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_anlyz_reports_data_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a864b36052253c46a64976b946c3462f0903217091f9337883b4d67b95da204b
description: A data report is based on the data that exists in your workspace. You can save it as an Excel, CSV, TSV, or TXT file.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Create a Data Report

A data report is based on the data that exists in your workspace. You can save it as an Excel, CSV, TSV, or TXT file.

1. On the **Export** tab, click **Reports** in the left panel.
2. Click the plus (**+**) icon.
3. Enter the general information:
    1. Name the report, and select the export format. To pull your data into BigQuery, select **CSV**.
    2. For **Purge Report History**, enter the number of days after which the report is deleted. For example, if you enter 30, the report’s history is deleted after 30 days.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/images/icon_note.png)
        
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