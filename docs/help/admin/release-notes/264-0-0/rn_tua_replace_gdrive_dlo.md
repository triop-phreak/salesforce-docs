---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1688a2fe2ed94901e50c9f73702bba358172ea83f1a32224f57a4d2e65c86d87
title: Replace Source Files to Keep Google Drive Data Lake Objects Current (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_tua_replace_gdrive_dlo.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_replace_gdrive_dlo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1679027bd999a4198538f35bb498fee374827da2c6adeccf9d4fbc278ec3b2b2
description: You can now replace a source file in an existing Google Drive data lake object (DLO) when the file is outdated. Select a file from the original or a different Google Drive connection without recreating the DLO or its refresh schedule. You can also switch file types, such as from CSV to XLSX, when the replacement file or sheet matches the DLO schema.
products:
  - Cross Cloud
release: "264"
---
# Replace Source Files to Keep Google Drive Data Lake Objects Current (Beta)

You can now replace a source file in an existing Google Drive data lake object (DLO) when the file is outdated. Select a file from the original or a different Google Drive connection without recreating the DLO or its refresh schedule. You can also switch file types, such as from CSV to XLSX, when the replacement file or sheet matches the DLO schema.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Replace Data in Google Drive is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**How:** To enable the feature, in Tableau Next Administration, go to**Settings** > **Tableau Next Features**, and turn on **Beta Connectors**. To use the feature, open the DLO for the Google Drive source, and click the **Replace Data** button. Select the Google Drive connection that contains the replacement data.

Select the replacement file or sheet. The source can use a different file if another DLO isn’t already using it. Confirm that the field names and data types match the existing DLO schema.

![Select a Google Drive connection dialog listing connections such as Sales Operations Drive, with Title, Workspace, Last Modified By, and Last Modified columns](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_tua_replace_gdrive_dlo.png)