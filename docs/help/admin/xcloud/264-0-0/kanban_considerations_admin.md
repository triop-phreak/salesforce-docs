---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a8c8fc0e802c6e6f33326514522a84a3660f651f448536da9334e3a0bbdf1fc
title: Considerations and Guidelines for Administering Kanban
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/kanban_considerations_admin.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.kanban_considerations_admin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93caf2f7f670ce2df86d9f9a5dc988c3bdfbd1ef92b44955a1cf9962266e3b4c
description: If your users work with kanban views, review considerations and guidelines for setup and customization.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Considerations and Guidelines for Administering Kanban

If your users work with kanban views, review considerations and guidelines for setup and customization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer </strong>Editions</td></tr></tbody></table>

## Display and Editing

- Kanban views show up to 200 cards. Kanban cards show up to four fields.
- The fields at the top of the details panel in kanban views are the first four fields defined in the compact layout.
- Users can move cards in kanban views even if their access to the field used for column grouping is read-only.
- In the kanban details panel, users can't change a record’s record type or owner, regardless of whether the path includes those fields.
- Suppose that the selected Group By and Summarize By fields are in a page layout assigned to a record type that the user can’t access. The kanban view doesn’t show records assigned to that record type.

## Subtabs

A subtab is created for a record type if both of the following conditions apply:

- The Group By and Summarize By fields are included in a page layout assigned to a record type that the user can access.
- At least one record is assigned to the record type.

## Column Summaries

Users can’t create column summaries from rollup summary or formula fields.

## Picklist Fields and Values

Kanban views don’t show columns that are based on inactive picklist fields or records associated with inactive picklist values.

## Path Configurations Exposed in Kanban Views

- When you configure key fields and success guidance in a path, kanban views configured for the same object, record type, and picklist also show the information.
- When you configure celebrations in a path, the confetti animation is also triggered in kanban views configured for the same object, record type, and picklist.
- Whichever celebration frequency you select, the animation is triggered once until the page is reloaded. For example, suppose that you select Always, and a kanban user moves two records to the column that triggers the animation. The animation plays only the first time the user moves a record.
- Celebrations don’t work on the lead status Converted.

## All Objects

## Activity Alerts on Opportunities

Kanban cards on opportunities show alerts for overdue tasks, no open activities, and no activity in the last 30 days. When opportunities have no overdue tasks and Einstein Activity Capture is enabled, the alerts on Opportunity Kanban aren’t shown. Activity alerts in kanban views aren’t customizable. If the links New Event and New Task aren’t displayed in activity alerts, do the following.

.

- Add a Create a Record global action for events and tasks. Give the actions these exact names: NewEvent and NewTask. Label them New Event and New Task.
- Assign a record type to each global action. New Event and New Task actions are each supported for only one record type.
- Add the actions to Lightning Experience Actions.

#### See Also

- [Work in a Kanban View](https://help.salesforce.com/s/articleView?id=xcloud.kanban_use.htm&release=264.0.0&type=5 "Narrow the records you want to focus on by searching and filtering a kanban view, and view records by record type. Update records by dragging, or edit a card without leaving the kanban view. If your Salesforce admin has set up key fields and guidance, you see them in the details panel. If you’re viewing opportunities, alerts help you move deals ahead.")