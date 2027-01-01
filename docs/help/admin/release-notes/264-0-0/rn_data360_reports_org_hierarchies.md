---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 991c0e541ccad4375331c47de42cf92ab99468338bb82c0e2fbb640fb7ad6b85
title: See Relevant Report Data by Using Organizational Hierarchies in Data 360 Reports (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_data360_reports_org_hierarchies.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_data360_reports_org_hierarchies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ce22fd28defbb9b547f0ea1ab7f5d84f8c492fa7230ba20e4a75add83349e5c
description: Filter Semantic Data Model reports to help your users focus on the report data that matters to their role. By defining role or manager hierarchies, you can provide a focused view of organizational data and simplify reporting across teams. Managers can easily analyze their team’s records or view all records.
products:
  - Cross Cloud
release: "264"
---
# See Relevant Report Data by Using Organizational Hierarchies in Data 360 Reports (Beta)

Filter Semantic Data Model reports to help your users focus on the report data that matters to their role. By defining role or manager hierarchies, you can provide a focused view of organizational data and simplify reporting across teams. Managers can easily analyze their team’s records or view all records.

**Where:** This change applies to Data 360 in Developer, Enterprise, Performance, and Unlimited editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Organizational Hierarchies in Data 360 Reports is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer’s sole discretion.

**How:** Before using organizational hierarchy filters,make sure that the User and User Role Data Model Objects (DMOs) are available. In the Semantic Data Model authoring page, define a role hierarchy or manager hierarchy for the semantic model used by your report.

Then, from Setup, in the Quick Find box, enter Reports and select **Reports and Dashboards Settings**. Then, select **Enable Organizational Hierarchy in Data Cloud Reports (Beta)**.

In the report editor, click the **Filters** tab and select **Add Organizational Filter** from the dropdown.

![Selecting the organizational filter option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_dcr_selecting_org_hierarchy.png)

Under the Organizational Hierarchy section, click the filter to select the hierarchy type and scope of data based on your organization.

![Selecting the hierarchy type and scope of records for organizational hierarchy](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_dcr_selecting_hierarchy_type_scope.png)

#### See Also

- [_Salesforce Help_: Use Organizational Hierarchies in Data 360 Reports (Beta)](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_org_hierarchies.htm&language=en_US)