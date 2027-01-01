---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b491f84647d1cb80b1cbc540ee20fa3dd3c25ef06542691feb27c9406301ea3
title: Perform Faster Drill-Downs with Dimensional Hierarchies in Data 360 Reports (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_data360_reports_dimensional_hierarchies.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_data360_reports_dimensional_hierarchies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7f2c797e11b56aa83af296733323cc62e76195e93347bf99be162865991ab9d
description: Use dimensional hierarchies in Data 360 reports to move between levels of detail without manually adding or removing individual fields. For example, analyze sales by product category, and then drill down into subcategories and individual products to identify what’s driving changes in performance. You can then roll up to higher-level groups to gain a broader view of performance trends and changes. This feature is now generally available.
products:
  - Cross Cloud
release: "264"
---
# Perform Faster Drill-Downs with Dimensional Hierarchies in Data 360 Reports (Generally Available)

Use dimensional hierarchies in Data 360 reports to move between levels of detail without manually adding or removing individual fields. For example, analyze sales by product category, and then drill down into subcategories and individual products to identify what’s driving changes in performance. You can then roll up to higher-level groups to gain a broader view of performance trends and changes. This feature is now generally available.

**Where:** This change applies to Data 360 in Developer, Enterprise, Performance, and Unlimited editions.

**How:** In the report editor, add a hierarchy field from the Fields panel to the Columns or Group Rows section.

To drill down and display the next level in the hierarchy, click **+** next to the dimension hierarchy field, or select **Drill Down** from the column actions menu.

![Selecting drill down option for dimension hierarchy](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_dcr_dimensional_hierarchies.png)

Similarly, to roll up to the top level of the hierarchy, click **X** next to the to the dimension hierarchy field or select **Remove Group** from the column actions menu.

#### See Also

- [_Salesforce Help_: Dimension Hierarchies in Data 360 Reports](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_dashboards_dimension_hierarchies.htm&language=en_US)