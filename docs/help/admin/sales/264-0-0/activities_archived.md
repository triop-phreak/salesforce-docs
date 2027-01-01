---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4beaa124e8bafa3667e57bbbb93c4b056cb686686c4909daecc3f3d24a058b83
title: Work with Archived Activities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/activities_archived.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.activities_archived.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e4cdba15c558224b3f4195980a75fcf5764214965008e415966fc50613fa499
description: Find, view, and edit the activities Salesforce has archived.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Work with Archived Activities

Find, view, and edit the activities Salesforce has archived.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

Salesforce archives these activities:

- Events that ended more than 365 days ago
- Closed tasks due more than 365 days ago
- Closed tasks created more than 365 days ago (if they have no due date)

Salesforce doesn’t archive recurring tasks or events in a series.

Salesforce doesn’t delete archived activities, but you can manually delete them.

When you create or refresh a sandbox, archived activities aren’t copied.

You can view and interact with archived activities in exported data and in certain locations in Salesforce.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Archived activities aren’t included in reports.

If you modify an archived activity such that it no longer meets the archival criteria, it’s no longer considered archived. Salesforce archives the activity again when it meets the criteria in the future.

For example, imagine that a task was created 365 days ago with no due date. It was closed some time earlier and is archived today, 365 days after its creation. Tomorrow, a user edits the task by adding a due date of Jan 1, 2020. Now, the task doesn't meet the archive criteria, and is unarchived. The task is rearchived 365 days after Jan 1, 2020, not 365 days after tomorrow, which is the last modified date.

## Lightning Experience

You can view the history of your work with customers, including archived activities, from several places.

Archived activities are in the activity timeline (1), where they can be viewed and edited.

Clicking **View All** (2) in the Activity History related list opens the Activity History tab.

![Archived activities](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/activities/rn_sales_productivity_activity_history_view_all.png)

In the Activity History tab, you can sort entries. Click the subject (1) to open and edit activities, including archived activities, or use the row-level dropdown (2) to edit or delete activities.

![Activity History tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/activities/rn_sales_productivity_activity_timeline_activity_related_list_big.png)

Clicking **View All** in the activity timeline opens the All Activity History list.

![Archived activities](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/activities/rn_sales_productivity_activity_timeline_archives.png)

The All Activity History list is ideal for printing.

![All Activity History tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/activities/rn_sales_productivity_activity_timeline_activity_related_list_printable.png)

Up to 2,000 records appear, including archived records.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note This view doesn’t include activities from Einstein Activity Capture. This view shows standard fields. Custom fields aren’t shown. Formula fields, except for HTML formula fields, aren’t shown.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note This view always shows the default background, even when a theme is in effect.

## Salesforce Classic

View archived activities in these locations in Salesforce Classic:

- In the Activity History related list or by clicking **View All**
    
    ![View All archived activities](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/activities/sales_productivity_archived_activities_classic.png)
- In the printable view of the record in the Name or Related To field
- Using the URL for the activity, if you know it