---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21f90184888c9fc693ce9d0f10faf818a0eb0c1908f6ca5f95929e12992c9236
title: Set a Source Time Zone for .CSV Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_csv_upload_timezonesettings.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_csv_upload_timezonesettings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4cdcc05ee7973ee40b2ab03fb89a9458896daa6dc8e5a8eb50a3b7aaa123a5b
description: When you upload .csv data to create or update a dataset, you can select the time zone of the data if it’s not GMT.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Set a Source Time Zone for .CSV Data

When you upload .csv data to create or update a dataset, you can select the time zone of the data if it’s not GMT.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

1. Upload your .CSV file to create a dataset.
2. At the page where you create a name and select an app for the dataset, specify the source and target time zone.
    
    ![Specify time zone settings when choosing the dataset name and app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_csvuploadtimezoneselect.png)
    
    From the Source File Time Zone picklist (1), select the time zone of the data. The Target Time Zone (2) is the time zone selected for your org in settings. CRM Analytics converts date-time values in the file from the source time-zone to the target time zone in the resulting dataset.