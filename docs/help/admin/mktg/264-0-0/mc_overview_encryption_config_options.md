---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ca5631b075de587c07238448f6aa12e4902d3675bb933bf0a9484bec567ec73
title: Encryption Configuration Options
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_encryption_config_options.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_encryption_config_options.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 125ac8dc1b40018f4771d977b1140986ab40216dba4f28b5a86032361918d501
description: Ensure that the data you bring into Marketing Cloud Engagement is encrypted by using a supported method of data ingestion.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Encryption Configuration Options

Ensure that the data you bring into Marketing Cloud Engagement is encrypted by using a supported method of data ingestion.

When you enable Field-Level Encryption in Marketing Cloud Engagement, use one of these methods to ingest data:

- Encrypt your data manually and import it. Extracted or exported data remains in the same encrypted format used before the import process.
- Import plain text data into Marketing Cloud Engagement. Your data is encrypted as part of the import process. Marketing Cloud Engagement then decrypts any extracted or exported data. You can export data using the data extension export process. Data is decrypted and exported to an FTP location.