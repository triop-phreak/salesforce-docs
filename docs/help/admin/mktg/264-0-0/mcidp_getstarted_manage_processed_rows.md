---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a6987e70fdcd864a074ff96da348a9789419bace66b9944df458087b66d8e68
title: Processed Rows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_getstarted_manage_processed_rows.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_getstarted_manage_processed_rows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81d4edd9b5db08b3d06357ea1277dc0b3baa98b286881ca0da6af9040bf49d21
description: Processed rows are the number of rows in the source file that are ingested to the data stream every time that data is processed.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Processed Rows

Processed rows are the number of rows in the source file that are ingested to the data stream every time that data is processed.

- For TotalConnect and LiteConnect, the number of processed rows is the number of rows in the file that you uploaded multiplied by the number of times that you processed it.
- For API connectors, the number of processed rows is the number of rows produced by the API connector multiplied by the number of times that you processed it.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/images/icon_note.png)

Note The mapping defined for your data stream doesn’t change the processed rows.

**Actions that change Processed Rows**

These actions add rows to the workspace and account row usage:

- Create, reprocess, rerun, or recreate a data stream
- Create or update Data Classifications
- Update API data stream Extended Properties
- Update API data stream Sliding Windows
- Imports or fixes applied in Fix & Maintain

These actions don’t add rows to the workspace and account row usage:

- Mapping change
- Delete data