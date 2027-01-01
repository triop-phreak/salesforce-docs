---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67d9045fb21ebc1e62eda111c37e052931b6f5d3efefb6de6e78cb476e01df90
title: Clean and Update Unformatted Excel Data Automatically with Data Interpreter (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_tua_data_excel_interpreter_ga.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_data_excel_interpreter_ga.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 229565dbaf4baeaae1abdeae8bf26ddbfc090875f60bf713e177af58c0c16577
description: Prepare, clean, and update unformatted Excel files automatically by using the Data Interpreter. Eliminate manual file restructuring by automatically fixing multi-row headers, merged cells, and extra title rows during initial upload. When re-uploading updated Excel files, manually select sub-tables to ensure Data Lake Objects refresh accurately. Your users get trusted data formatting from upload to insight without breaking downstream data pipelines.
products:
  - Cross Cloud
release: "262"
---
# Clean and Update Unformatted Excel Data Automatically with Data Interpreter (Generally Available)

Prepare, clean, and update unformatted Excel files automatically by using the Data Interpreter. Eliminate manual file restructuring by automatically fixing multi-row headers, merged cells, and extra title rows during initial upload. When re-uploading updated Excel files, manually select sub-tables to ensure Data Lake Objects refresh accurately. Your users get trusted data formatting from upload to insight without breaking downstream data pipelines.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**How:** To import and clean unformatted Excel files, go to your workspace and upload an .xlsx file. After it’s uploaded, click **Run** to automatically resolve formatting issues or separate subtables before ingesting your data.

![Selecting a source table for the data interpreter.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/analytics/rn_tua_data_excel_interpreter_ga.png)