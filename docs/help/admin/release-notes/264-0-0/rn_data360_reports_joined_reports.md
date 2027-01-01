---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35290f1c4f5274d98e79c6d8f08142d8776aa59c69a1204e35d445f9b7124278
title: Compare Data 360 Objects Side by Side with Data 360 Joined Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_data360_reports_joined_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_data360_reports_joined_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f01773f9e67d69cf2997fb7ddb8ee9698f14ecfec43a1089d5cd7e57a9a93c32
description: Analyze data from multiple Data Model Objects (DMOs) in one joined report instead of exporting data to a spreadsheet. Build separate blocks from report types based on different DMOs, and group them across blocks using a shared field to compare data side by side. For example, compare the Accounts report type and the Opportunities report type side by side, grouped by Industry, to identify market sectors with active opportunities and highlight potential untapped accounts.
products:
  - Cross Cloud
release: "264"
---
# Compare Data 360 Objects Side by Side with Data 360 Joined Reports

Analyze data from multiple Data Model Objects (DMOs) in one joined report instead of exporting data to a spreadsheet. Build separate blocks from report types based on different DMOs, and group them across blocks using a shared field to compare data side by side. For example, compare the Accounts report type and the Opportunities report type side by side, grouped by Industry, to identify market sectors with active opportunities and highlight potential untapped accounts.

**Where:** This change applies to Data 360 in Developer, Enterprise, Performance, and Unlimited editions.

**How:** Create or open a Data 360 report based on a data model object (DMO). In edit mode, change the report format to Joined, and then click **Add Block** to add another report type that shares common fields with the base block.

![Creating joined reports in Data 360 reports](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_dcr_creating_joined_reports.png)

#### See Also

- [_Salesforce Help_: Compare Data Across Data Model Objects with Joined Reports](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_joined_reports.htm&language=en_US)