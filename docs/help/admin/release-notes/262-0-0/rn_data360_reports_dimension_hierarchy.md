---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed8b497a5761a20e655855581e7151fa5508c2e984da731616ae06bc7d2e2517
title: Perform Faster Drill-Downs with Dimensional Hierarchies (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_data360_reports_dimension_hierarchy.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_data360_reports_dimension_hierarchy.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f72b8ee009f83ca0bfb4588301ee144b98d20139a4bc1f29e791cf99f1e73356
description: Navigate through various levels of data granularity directly within Data 360 reports built on semantic models. Perform seamless drill-down and roll-up actions on related fields, such as product categories or dates, using dimensional hierarchies. Instead of manually selecting individual fields, move seamlessly between levels to quickly compare performance across dimension groups.
products:
  - Cross Cloud
release: "262"
---
# Perform Faster Drill-Downs with Dimensional Hierarchies (Beta)

Navigate through various levels of data granularity directly within Data 360 reports built on semantic models. Perform seamless drill-down and roll-up actions on related fields, such as product categories or dates, using dimensional hierarchies. Instead of manually selecting individual fields, move seamlessly between levels to quickly compare performance across dimension groups.

**Where:** This change applies to Data 360 in Developer, Enterprise, Performance, and Unlimited editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Dimension Hierarchies in Data 360 Reports is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer’s sole discretion.

**How:** In Setup, in the Quick Find box, enter Reports and select **Reports and Dashboards Settings**. Then, select **Enable Dimensional Hierarchy in Data Cloud Reports (Beta)**. To navigate data levels in the Report Builder, add a hierarchy field from the Field Selector to your Columns or Group Rows sections.

To drill down and display the next level in the hierarchy, click **+** next to the dimension hierarchy field, or select **Drill Down** from the column actions menu.

![Selecting drill down option for dimension hierarchy](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/analytics/rn_dcr_262_dimensional_hierarchy.png)

Similarly, to roll up to the top level of the hierarchy, click **X** next to the to the dimension hierarchy field or select **Remove Group** from the column actions menu.

#### See Also

- [_Salesforce Help_: Dimension Hierarchies in Data 360 Reports (Beta)](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_dashboards_dimension_hierarchies.htm&language=en_US)