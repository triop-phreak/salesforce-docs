---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1a722953a36b6222d8bffa3bd0a2b5da0dee51d166216a8e39569137d39007b
title: Manage Null Values in CSV-Based Decision Tables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_bre_csv_decision_table_null_handling.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bre_csv_decision_table_null_handling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e27b035872b90ff8ae0257ef92840f86805fa9a1b0b87238f20f64250d58dfef
description: Decision tables that use a CSV file store empty cells as null values. If you add the literal string "null", it's treated as invalid. For boolean columns, empty cells default to false. If you have existing CSV files with empty strings that you didn't intend as null values, update the CSV file to reflect your intended behavior.
products:
  - Cross Cloud
release: "264"
---
# Manage Null Values in CSV-Based Decision Tables

Decision tables that use a CSV file store empty cells as null values. If you add the literal string "null", it's treated as invalid. For boolean columns, empty cells default to false. If you have existing CSV files with empty strings that you didn't intend as null values, update the CSV file to reflect your intended behavior.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions where Business Rules Engine is enabled.

#### See Also

- [_Salesforce Help_: How Null Values Work in Decision Tables](https://help.salesforce.com/s/articleView?id=ind.bre_null_values_dt.htm&language=en_US)
- [_Salesforce Help_: Add CSV Data to Decision Tables](https://help.salesforce.com/s/articleView?id=ind.bre_upload_csv_dt.htm&language=en_US)
- [_Salesforce Help_: Edit Decision Tables with CSV Files](https://help.salesforce.com/s/articleView?id=ind.bre_dt_edit_decision_tables_with_csv_files.htm&language=en_US)