---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ca395e592380e97fe2aaac5bbb3fd54c74ec1c36a4064e03e9beb18956a7b2f
title: Data Collection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_data_collection.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_data_collection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04a00151bc056a0793ec1e25a21bee9a429387181cc19b664c425a86e6e64942
description: Prepare, upload, and collect energy use data in Net Zero Cloud to track emissions and create records for environmental, social, and governance (ESG) reporting and emissions forecasting.
products:
  - Net Zero
release: "264"
---
# Data Collection

Prepare, upload, and collect energy use data in Net Zero Cloud to track emissions and create records for environmental, social, and governance (ESG) reporting and emissions forecasting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Developer, Performance, and Unlimited Editions</td></tr></tbody></table>

Before you upload bulk energy use records, make sure your file does not include any duplicate records. If you've already uploaded duplicates, ensure the records you want to remove aren't associated with any carbon footprint records. Then, ask your Salesforce admin to delete them.

- **[Collect Energy Use Data](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_collect_energy_use_data.htm&release=264.0.0&type=5)**  
    Building and asset managers can collect and enter their monthly energy use data into Net Zero Cloud by using the Collect Energy Use Data flow component.
- **[Upload Documents with Intelligent Document Reader](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_upload_and_process_documents_by_using_intelligent_document_reader.htm&release=264.0.0&type=5)**  
    Upload documents such as your utility bills, and extract their data to create and update Net Zero Cloud object records. Intelligent Document Reader requires an Amazon Web Services (AWS) account to access Amazon Textract to extract the data.
- **[Upload Data by Using Dataloader.io](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_dataloader_io.htm&release=264.0.0&type=5)**  
    Use Dataloader.io for your data loading needs to expedite the environmental, social, and governance (ESG) reporting process, and improve ESG metrics. Import ESG CSV files directly into the platform. This includes energy usage metrics, employee pay and demographics, and tax filings.
- **[Upload Data by Using CSV Data Management for Industries](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_upload_data_using_csv_data_management.htm&release=264.0.0&type=5)**  
    Use CSV File Import to upload environmental, social, and governance (ESG) data such as energy use information in bulk into Net Zero Cloud objects. After you upload a file, select the matching object, match CSV column headers to Salesforce fields, validate, and upsert or insert records.