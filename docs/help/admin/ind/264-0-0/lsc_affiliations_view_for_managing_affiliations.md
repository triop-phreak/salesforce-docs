---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34582c00fa2281029e5d04560a980050c9ab52133db53aee2a6ec9fa6c50a828
title: Views for Managing Affiliations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_affiliations_view_for_managing_affiliations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_view_for_managing_affiliations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fa0535bf872c0ee71904fd33e7535dfe7f8bbe254a58222b571a52d648cddd4
description: Life Sciences Cloud provides distinct views for affiliations, each designed to help you visualize account relationships for different purposes. The Table View presents data in a structured list. The Hierarchy View shows relationships in an org-chart format for mobile users. The Network View visualizes connections as a graph. Understanding each view helps you select the one that best fits your workflow.
products:
  - Life Sciences
release: "264"
---
# Views for Managing Affiliations

Life Sciences Cloud provides distinct views for affiliations, each designed to help you visualize account relationships for different purposes. The Table View presents data in a structured list. The Hierarchy View shows relationships in an org-chart format for mobile users. The Network View visualizes connections as a graph. Understanding each view helps you select the one that best fits your workflow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The Account Affiliations component shows affiliations in an Account record page layout. The component works only on a single layout Lightning page template such as Header and One Region, rather than on multi-column layouts.

## Affiliations Table View

The Affiliations Table View presents account relationships in a structured table format. This view is also called the list or grid view. This view lists all active affiliations with a start date that falls within the effective start and end dates of the Provider Affiliation. Configure columns to show the key details for each affiliation.

The affiliations table view is available on both web and mobile, but some controls differ on mobile.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note On the Life Sciences Cloud mobile app, the Affiliations table view has these display limitations:

- **Cross-object fields aren't supported.** The mobile app shows only fields that exist directly on the Provider Affiliation object. Fields from a related object—for example, an Account field added as Account ID > <field>—appear on the web but don't appear on mobile.
- **Column limit.** The mobile table view shows up to 4 field set columns, in addition to the Account column. If your field set includes more than 4 fields, the mobile table view shows only the first 4. The web table view has no such limit, so a field set with 5 or more fields can look different on the web versus mobile.
- **Search and account-type filters aren't available.** The mobile table view doesn't include the search box or the Healthcare Professionals and Healthcare Organizations filters. The Filters menu includes Show Inactive, Show Outside Territory, Show Soft Affiliations, and Record Type when affiliation record types exist.

Users can use a search box to filter accounts by name. The view includes out-of-the-box filters such as Strength, Healthcare Professionals (HCPs), Healthcare Organizations (HCOs), and Territories. The search box and the HCP and HCO filters are available only on the web.

For the web affiliation table view, if a user selects a single territory as a filter, the filtered territory only shows an account if both affiliated accounts are in the same territory. Otherwise, the All Territories filter option shows the account.

The table view shows accounts both within and outside the user's territory. Clicking an affiliated account in the table view opens a profile panel that shows details about the account. Create affiliations and update existing ones directly within the view.

## Affiliations Hierarchy View

The Hierarchy view gives mobile users an org chart style view of affiliations between HCPs and HCOs. This view shows only an account’s Hard Affiliations. It presents these relationships in a structured hierarchy that can be viewed for accounts within the current territory or outside it. If an account has multiple hard affiliations, the view displays separate tiles for each. Filtering options available in the Hierarchy view include Record Type, Role, Show Inactive, and Show Outside Territory.

Unlike the List and Network views, the Hierarchy view doesn't support configurable filters. The Show Inactive filter depends on the Effective Start and End Dates of the Provider Affiliation. Tapping an account name within the Hierarchy opens the Account Summary for that account.

The parent account nodes are intentionally not clickable for popover display in the Hierarchy view. They serve as navigation controls when multiple parent accounts exist in the hierarchy. When you tap a parent node, it reorganizes the view by fetching and displaying that parent's children in the bottom section.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The Affiliations Hierarchy view is available only on mobile.

## Affiliations Network View

The Network View visualizes affiliations as a graph. In the graph, lines (or connectors) link account nodes to represent the affiliations. You enable this view in the Admin Console. The appearance of the connectors is configurable. This view shows Hard or Soft types of affiliations. The Network View includes configurable filters such as Record Type and Role. The Show Inactive filter depends on the Effective Start and End Dates of the Provider Affiliation. Opening an account node in the network diagram expands the view to show its related affiliations. Use the network diagram to view affiliations. To edit an affiliation, use the Table View.

Depending on the affiliation's direction, the graph connecting accounts shows either a one-way or two-way arrow. A one-way arrow indicates a unidirectional affiliation, while a two-way arrow represents a bidirectional affiliation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The affiliations network view is available on both web and mobile.