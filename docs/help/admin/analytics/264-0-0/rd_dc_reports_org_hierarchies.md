---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc496650e24648a3df25f70c1f01592485b8213427a1efa25280e90633bb4fa3
title: Use Organizational Hierarchies in Data 360 Reports (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/rd_dc_reports_org_hierarchies.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_org_hierarchies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7d8b057d2c3df2d29fe7707f8ce200b0c1e9231ffc94393f5ef5e2ed50c0fec
description: Use organizational hierarchies in Semantic Data Model reports to analyze data based on role or manager relationships defined in your semantic model. This is useful when your users need to view report data scoped to their position in your company. For example, managers can view records for users below them in the hierarchy, or view all records without hierarchy-based filtering.
products:
  - Cross Cloud
release: "264"
---
# Use Organizational Hierarchies in Data 360 Reports (Beta)

Use organizational hierarchies in Semantic Data Model reports to analyze data based on role or manager relationships defined in your semantic model. This is useful when your users need to view report data scoped to their position in your company. For example, managers can view records for users below them in the hierarchy, or view all records without hierarchy-based filtering.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Data 360 in <strong>Enterprise</strong><strong>Performance</strong><strong>Unlimited</strong>, and <strong>Developer</strong>Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note Organizational Hierarchies in Data 360 Reports is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer’s sole discretion.

## Supported Hierarchy Types

Organizational hierarchy reporting supports these hierarchy types:

- **Role hierarchy** - Filters report data based on roles defined in your org's hierarchy.
- **Manager hierarchy** - Filters report data based on manager-to-user relationships.

## How Organizational Hierarchy Reporting Works

Organizational hierarchies are defined in the Semantic Data Model authoring page using the User and User Role data model objects (DMOs).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note Organizational hierarchy filtering is available only for reports based on a Semantic Data Model.

Before applying an organizational filter, define a role or manager hierarchy in the semantic model. When the semantic model used by a report includes a supported organizational hierarchy, you can add an organizational filter from the report's Filters panel.

Select a hierarchy and define the scope of the report data:

- **My team's records** - Shows your records and records for all users below you in the selected hierarchy.
- **All records** - Shows all records without an organizational hierarchy filter.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note If report data doesn't contain a matching field for the selected hierarchy, or if no data is available, the report returns no records.

- **[Filter Report Data by Organizational Hierarchy (Beta)](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_org_hierarchies_filter.htm&release=264.0.0&type=5)**  
    Add an organizational filter to a Semantic Data Model report to scope the data by a role or manager hierarchy defined on the underlying semantic model. Select whether to see your team's records or all records in the hierarchy tree.