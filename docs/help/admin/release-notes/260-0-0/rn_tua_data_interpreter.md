---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6f9eeb61b7f915ce234d9a200620f38ec1b8a3b47a0d024e4a95d8428429831
title: Use the Data Interpreter to Move Data from Upload to Insights (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_tua_data_interpreter.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_data_interpreter.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb9b95fb0fab170a579b63cf151d69397265aebc3cea214c74def0652ff23188
description: The Data Interpreter for Tableau Next automates the cleaning of unformatted Excel files. It identifies and resolves common spreadsheet issues such as multi-row headers, merged cells, and rows containing titles or notes. The Data Interpreter’s transforms formatting issues without requiring manual edits to the original file.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Use the Data Interpreter to Move Data from Upload to Insights (Beta)

The Data Interpreter for Tableau Next automates the cleaning of unformatted Excel files. It identifies and resolves common spreadsheet issues such as multi-row headers, merged cells, and rows containing titles or notes. The Data Interpreter’s transforms formatting issues without requiring manual edits to the original file.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note Data Interpreter is a pilot or beta service that is subject to the Beta Services Terms at Agreements - Salesforce.com or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the Product Terms Directory. Use of this pilot or beta service is at the Customer's sole discretion.

**How:** In a new or existing workspace, click **Connect to New Data** or **Add**, and then select Upload File. To resolve formatting issues, click **Run Data Interpreter**.

![Running Data Interpreter on an Excel file with duplicate columns.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/analytics/rn_tua_data_interpreter.png)

The Data Interpreter generates a refined version of your file for review. It handles complex layouts by automatically splitting multiple tables on a single sheet into distinct datasets.

![Data Interpreter resolved duplicate columns.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/analytics/rn_tua_data_interpreter_2.png)