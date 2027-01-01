---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89d28ac9ca831aab837476a67715e02987e5c71a608fb59fd5c909d167f4d3fe
title: Organizational Hierarchy Types and Structures (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_org_hierarchy_org_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_org_hierarchy_org_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1022dc90be478ef67fade2111bb79dc33f367462dceef4ecf74070b2c5b8cb7
description: Tableau Semantics supports two organizational hierarchy types — Manager Hierarchy and Role Hierarchy — each of which aggregates data differently and determines the scope of 'My Team' filtering for your users.
products:
  - Data 360
release: "264"
---
# Organizational Hierarchy Types and Structures (Beta)

Tableau Semantics supports two organizational hierarchy types — Manager Hierarchy and Role Hierarchy — each of which aggregates data differently and determines the scope of 'My Team' filtering for your users.

### Required Editions

Filtering by "My Team" shows all users below you in the hierarchy. The scope depends on which hierarchy type your org uses:

- **Manager Hierarchy**: Your direct and indirect reports
- **Role Hierarchy**: All users in subordinate roles

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_note.png)

Note Organizational Hierarchies in Tableau Semantics is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

## Manager Hierarchy

Manager Hierarchy uses manager/report assignments from user profiles where each person has one manager (or none if top-level). Use this hierarchy for people analytics, HR reporting, and org charts. The "My Team" filter returns all your direct and indirect reports.

**Auto-Generated Fields**

Tableau Semantics auto-generates the following fields:

- **User Hierarchy**: ID path through the management chain
- **Username Path**: Name path through the management chain (hidden by default)
- **User Level**: Depth in the management tree

You can also add additional optional fields from the User DMO when configuring the hierarchy.

**Example: Manager Hierarchy with 3 Levels**

Org Structure:

- Level 1: Sarah Chen
- Level 2: Michael Rodriguez
- Level 3: Robert Martinez

Auto-generated fields for Robert Martinez:

- **User Hierarchy**: 005UA00000119YjYAI | 005UA00000... | 005UA00000...
- **User Name Path**: Sarah Chen | Michael Rodriguez | Robert Martinez (hidden by default)
- **User Level**: 3

When Michael Rodriguez filters a metric by "My Team," he sees aggregated data for the managers who report to him, such as Robert Martinez. When Sarah Chen filters by "My Team”, she sees data for Michael, Robert, and everyone below them rolled up.

The following image shows a visualization using the Manager hierarchy: Level 1, Level 2, and Level 3 in rows with SUM(Sales), filtered by User Hierarchy. Sales roll up from individual managers to the CEO.

![Example: Manager Hierarchy](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/sl_example_manager_hierarchy.png)

## Role Hierarchy

Role Hierarchy uses role assignments from user profiles where each role has a parent role (or none if top-level). This hierarchy follows your organization's job titles and positions as defined in Salesforce Role Hierarchy. Use this for sales analytics, sales pipeline and quota rollup, forecasting, and revenue reporting where data visibility should follow role structure.

**Role Hierarchy Structures**

Role Hierarchy comes in two structural variations depending on how your org assigns roles:

- **Single User per Role**: One person per position
- **Multi User per Role**: Multiple people share the same role

When using "My Team" filtering, the results include all users in roles beneath yours in the hierarchy.

**Auto-Generated Fields**

Tableau Semantics auto-generates the following fields:

- **User Hierarchy**: User ID path through the management chain
- **Role Hierarchy**: Role ID path through the role chain
- **Role Name**: Name path through the role chain (hidden by default)
- **Role Level**: Depth in the role tree

You can also add additional optional fields from the UserRole DMO when configuring the hierarchy.

**Example: Role Hierarchy with 3 Levels**

Org Structure:

- Level 1: Sarah Chen (CEO)
- Level 2: Jennifer Kumar (VP Engineering) and Michael Rodriguez (VP Sales)
- Level 3: Robert Martinez (Manager EMEA) and Thomas White (Manager APAC), both under VP Sales

Auto-generated fields for Robert Martinez (Manager EMEA):

- **User Hierarchy**: 005UA00000119YjYAI | 005UA00000... | 005UA00000...
- **Role Hierarchy**: ID path through the role chain (CEO → VP Sales → Manager EMEA)
- **Role Name**: Manager EMEA
- **Role Level**: 3

When Michael Rodriguez (VP Sales) filters a metric by "My Team," he sees aggregated Sales for the roles beneath him: Manager EMEA and Manager APAC. When Sarah Chen (CEO) filters by "My Team," Sales roll all the way up: her total combines VP Sales, VP Engineering, and every manager below them.

In the "Role - Levels drilldown by Sales" visualization, Level 1, Level 2, and Level 3 appear as rows with SUM(Sales) in columns. Sarah Chen's Level 1 bar (~2M) equals the sum of all roles below her, while each manager's bar shows only their own contribution.

![Example: Role Hierarchy](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/sl_example_role_hierarchy.png)