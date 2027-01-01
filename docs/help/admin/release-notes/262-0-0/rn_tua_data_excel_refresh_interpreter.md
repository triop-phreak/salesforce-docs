---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9879fe822e6df677927c1c714244279a422cdbcd13d63a58681c599faeb0420f
title: Use the Data Interpreter to Refresh Excel Files
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_tua_data_excel_refresh_interpreter.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_data_excel_refresh_interpreter.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34ec3a6d45826152a0d619cfd1d2ed5a29aefb9540932cb65866c2009c885491
description: You can now use the Data Interpreter during Excel (.xlsx) file re-uploads to refresh Data Lake Objects built from non-standard layouts. A sheet selector enables you to identify specific sub-tables rather than relying on automatic matching logic. This control makes sure that updated data ranges ingest correctly without manual restructuring.
products:
  - Cross Cloud
release: "262"
---
# Use the Data Interpreter to Refresh Excel Files

You can now use the Data Interpreter during Excel (.xlsx) file re-uploads to refresh Data Lake Objects built from non-standard layouts. A sheet selector enables you to identify specific sub-tables rather than relying on automatic matching logic. This control makes sure that updated data ranges ingest correctly without manual restructuring.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**How:** To update a specific table, go to its Data Lake Object and select **Replace Data**. To add your revised Excel file, click **Upload File**, then select the source table to overwrite the current one. Finally, initiate the data interpreter by clicking **Run**.

![Selecting a source table for the data interpreter.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/analytics/rn_tua_data_excel_refresh_interpreter.png)