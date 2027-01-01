---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4eecbf43d0383ff5af72a370dec98d143d158f27902c06f195ce9b474d9683ba
title: CSV Data Management for Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_csv_data_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_csv_data_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 468c7b12d2ac49c12ff06b5307d39e04d68a2278cef0c69d2b64305171ce2657
description: Import large datasets into evergreen Manufacturing from CSV files with minimal manual entry. You can normalize data from different sources, insert, update, or upsert records, and validate the results.
products:
  - Manufacturing
release: "264"
---
# CSV Data Management for Manufacturing Cloud

Import large datasets into evergreen Manufacturing from CSV files with minimal manual entry. You can normalize data from different sources, insert, update, or upsert records, and validate the results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Use Case

A manufacturer needs to move product, asset, sales agreement, customer, and case data from external systems into evergreen Manufacturing. CSV Data Management standardizes source data and loads it into standard or custom objects. Suppliers that use Program Based Business can also import program and variant forecasts to derive component forecasts.

**Impact:** Load and validate large external datasets reliably while reducing manual entry and data errors.

## Key Features

CSV Data Management gives you an end-to-end path from raw CSV to validated records:

- Bulk import: Insert, update, or upsert data in standard and custom objects.
- Data standardization: Normalize data from different sources into a common structure.
- Guided field mapping: Select a target object and map CSV columns to object fields in the CSV File Import app.
- Validation and logs: Validate imported data and review the import log.

If an import fails or contains errors, check the import log, correct the CSV file based on the error descriptions, and reimport the file.

To learn how to import large amounts of data from CSV files, see [CSV Data Management](https://help.salesforce.com/s/articleView?id=ind.csv_file_import.htm&language=en_US&type=5).