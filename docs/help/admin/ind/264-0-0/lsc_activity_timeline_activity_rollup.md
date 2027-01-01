---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c4e8317a4fccfb0561a1b3f97ff6b5f8ec98d587e74dd708b9896be707a15d3
title: Understanding Activity Rollup for Healthcare Organizations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_timeline_activity_rollup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_activity_rollup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9020970faf40f34378eb30fbd1e64f12d8b9d57f9534b9510ab8755dba6e5ac
description: Activity rollup provides a unified view of engagement by combining activities for a Healthcare Organization (HCO) and its affiliated Healthcare Professionals (HCPs) in a single timeline. This consolidation allows your users to see a full picture of interactions at the institution level, improving efficiency and coordination across accounts.
products:
  - Life Sciences
release: "264"
---
# Understanding Activity Rollup for Healthcare Organizations

Activity rollup provides a unified view of engagement by combining activities for a Healthcare Organization (HCO) and its affiliated Healthcare Professionals (HCPs) in a single timeline. This consolidation allows your users to see a full picture of interactions at the institution level, improving efficiency and coordination across accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

When configured, the Activity Timeline consolidates and shows activities from affiliated accounts directly within the HCO's activity timeline. On an HCO account, you can see activities from affiliated accounts, such as HCPs and child HCOs. This rollup offers a full picture of interactions at the institutional level.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Rollup functionality works in one direction. HCP activities appear on the HCO's Activity Timeline, but HCO activities don't appear on the HCP's timeline.

## Impact on Activity Timeline and Calendar Views Filters

Implementing activity rollup introduces an Affiliations filter on the Activity Timeline and Calendar views. Use this filter to narrow down activities based on affiliated accounts.

The filter appears when provider affiliation records exist where a person account is affiliated with an HCO account. Admins can also configure the filter to only display activities from specific Affiliation Roles, such as Admitting or Staff. You can apply a maximum of five affiliation roles for filtering.

## Customize Display of Rolled-Up Activities

To tell the difference between activities from various affiliated HCPs, you can customize the text for each activity. Salesforce admins set up custom labels that include details like the HCP’s name or account ID within the activity’s header or body.

The custom label for the rollup activity header takes precedence over the standard header text label when the rollup feature is active. With this feature, you can create specific text customizations for rolled-up activities. With the rollup feature's filters and customization options, you get a more efficient understanding of all engagements tied to an HCO.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The Activity Timeline can generate an error if the Rolled-Up Activity Header Custom Label is missing.