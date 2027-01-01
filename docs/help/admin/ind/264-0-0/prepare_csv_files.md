---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42645685a72c85401e167a7917741c733656acbbee1e581424585dfc558db9c2
title: CSV File Readiness
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prepare_csv_files.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prepare_csv_files.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f19dddf067108bb1a390c17f1e57981e6b9fb54207c811986b29fd84f4e51e90
description: Input large amounts of data by preparing it in a CSV file and importing it into Salesforce. You can import data into Salesforce standard objects and custom objects.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# CSV File Readiness

Input large amounts of data by preparing it in a CSV file and importing it into Salesforce. You can import data into Salesforce standard objects and custom objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.csv_data_management_permissions_and_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for CSV Data Management. Then, learn how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

Ensure that these prerequisites are met when you prepare the CSV files for data import.

- The first row in a CSV file lists the field names for the object that you're processing. Each subsequent row corresponds to a record in Salesforce.
- When you create a record, you must include the required fields. You can optionally include any other field for the object.
- The files must be in UTF-8 format. When Salesforce receives the files, they’re converted to base64 format. This conversion can increase the data size by approximately 50%. To account for the data size increase, upload data that doesn’t exceed 100 MB.
- The supported delimiters are comma, backquote, caret, pipe, semicolon, and tab for columns, and line feed for rows.
- You can import only User Interface API-enabled objects.
- The ID field of the record is required in the CSV file for an update operation, which identifies the record to update.
- The ID field or the external ID field of the record is required for an upsert operation, which identifies the record to update and the record to insert.
- The date fields must follow the yyyy-MM-dd format.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-csv_data_import-264-0-0-production-enus/527f65f2-28cd-446b-8276-8884cc3ad2dc/images/icon_note.png)

Note You can now use the [**Generate Import Template**](https://help.salesforce.com/s/articleView?id=ind.generate_csv_data_import_template.htm&release=264.0.0&type=5 "Generate and download a comma-separated values (CSV) template file for your data import. The template includes the required object headers, which help you map your data to the correct Salesforce object fields and prevent import errors.") option to download a comma-separated values (CSV) template file for your data import. The template includes the required object headers, which help you map your data to the correct Salesforce object fields and prevent import errors.

#### See Also

- [User Interface API: Supported Objects](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_all_supported_objects.htm)
- [Valid Date Format in Records](https://developer.salesforce.com/docs/atlas.en-us.api_asynch.meta/api_asynch/datafiles_date_format.htm)