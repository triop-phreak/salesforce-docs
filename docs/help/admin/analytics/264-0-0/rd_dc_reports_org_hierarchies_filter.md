---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64418df77a5e70410ce6a79b00c41acbca83186c73c520a8ed81943d78a25fd1
title: Filter Report Data by Organizational Hierarchy (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/rd_dc_reports_org_hierarchies_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_org_hierarchies_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2994dfc0caee328afc4c7dc4c0c39b77e1b6a45c875e8734641e2547088c7d5f
description: Add an organizational filter to a Semantic Data Model report to scope the data by a role or manager hierarchy defined on the underlying semantic model. Select whether to see your team's records or all records in the hierarchy tree.
products:
  - Cross Cloud
release: "264"
---
# Filter Report Data by Organizational Hierarchy (Beta)

Add an organizational filter to a Semantic Data Model report to scope the data by a role or manager hierarchy defined on the underlying semantic model. Select whether to see your team's records or all records in the hierarchy tree.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Data 360 in <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note Organizational Hierarchies in Data 360 Reports is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer’s sole discretion.

Before you begin, complete these steps.

- Make sure that the User and User Role DMOs are present in Data 360.
- In the Semantic Data Model authoring page, define an organizational hierarchy on the semantic model that the report is based on. Select role or manager as the hierarchy type. The Semantic Data Model authoring page uses the User and User Role DMOs to build the hierarchy.
- Turn on **Enable Organizational Hierarchy in Data Cloud Reports (Beta)** in the Reports and Dashboards settings.

1. Create or open a Data 360 report based on a Semantic Data Model.
2. In the report edit mode, click the **Filters** tab and select **Add Organizational Filter** from the dropdown.
    
    If you don't see the Add Organizational Filter option, confirm that the underlying semantic model defines a role or manager hierarchy.
    
    ![Selecting the Add Organizational Filter option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/dcr_selecting_org_hierarchy.png)
3. Select the hierarchy type to filter by.
    
    Available hierarchy types depend on the hierarchies defined in the semantic model, such as Role hierarchy or Manager hierarchy.
    
    ![Selecting the hierarchy type and scope for organizational hierarchy filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/dcr_selecting_hierarchy_type_scope.png)
4. Select how to filter records:
    - **My Team's Records** - shows your records and all your team members' records below you in the selected hierarchy.
    - **All Records** - no organizational filter applies.

The report shows data for the selected hierarchy type and filter option. If the report data doesn't contain a matching field with the hierarchy, or if you have no data in the hierarchy, the report shows no records.