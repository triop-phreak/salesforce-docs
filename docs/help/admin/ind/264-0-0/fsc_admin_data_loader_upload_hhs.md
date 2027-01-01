---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9af94b6fdfa9fb4a8db44dad89de1a611d09d0c60b3dbb307d73a9fe77e19b91
title: Upload Household Data Using Data Loader
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_loader_upload_hhs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_loader_upload_hhs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4d392f6369015e5b32e63a50e9a746513a9d1e286f963e662a69022db494240
description: Upload data about households using Data Loader.
products:
  - Financial Services
release: "264"
---
# Upload Household Data Using Data Loader

Upload data about households using Data Loader.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. In the Developer Console, look up the Id for the `IndustriesHousehold` record type for the Account object.
    1. From the Salesforce header, open Developer Console.
    2. Select Query Editor.
    3. Enter this SOQL query: `SELECT DeveloperName, Id, SobjectType FROM RecordType Where SobjectType='Account' AND DeveloperName='IndustriesHousehold'`.
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_tip.png)
        
        Tip As you queried for the Id in an earlier step when you uploaded individual data, check the History pane. If your previous query is listed, reuse it.
    4. **Execute** the query.
    5. From the query results, copy the Id from the record.
2. In Data Loader, export the Account object to a CSV file.
    
    We recommend that you export the data to a new CSV file and use the file name household.csv.
3. In the resulting household.csv file, delete all columns except, FinServNotes\_\_c, Name, RecordTypeId, and OwnerId, and any custom fields that you’ve added.
    
    OwnerId is required only if you want to change OwnerID values so that team members are assigned ownership of household records.
4. In the household.csv file, paste the Id value that you copied from your earlier query into the RecordTypeId field for every household record that you upload.
5. In the household.csv file, enter the rest of your household data.
6. In Data Loader, use **Insert** and identify that you are updating the Account object with the data from your updated household.csv file. Choose **Create or Edit a Map** and select **Auto-Match Fields to Columns**. Upload your data.
7. In your org, check for the household records to verify your upload of Account data.