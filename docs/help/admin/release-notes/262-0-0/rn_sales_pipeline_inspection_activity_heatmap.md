---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2207aca11e10dc868012a2293a3f3b7872ebbed37eec60f1881f4d6b4d8a4866
title: Gauge Relationship Health Quickly in Pipeline Inspection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_sales_pipeline_inspection_activity_heatmap.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_pipeline_inspection_activity_heatmap.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d265509d397c67b5453a47d099dda342d1c888fba16306b654e5122da3c89df
description: Give your sellers the ability to assess engagement levels without scrolling through the activity timeline. Pipeline Inspection now includes an Activity column with a heatmap that tracks inbound and outbound activities, such as voice calls, video calls, events, and emails, over a 30-day period.
products:
  - Cross Cloud
release: "262"
---
# Gauge Relationship Health Quickly in Pipeline Inspection

Give your sellers the ability to assess engagement levels without scrolling through the activity timeline. Pipeline Inspection now includes an Activity column with a heatmap that tracks inbound and outbound activities, such as voice calls, video calls, events, and emails, over a 30-day period.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Agentforce Sales.

**When:** The Activity column is available in Pipeline Inspection starting in May 2026.

**Who:** Users with Einstein Conversation Insights and Einstein Activity Capture can add the Activity column to Pipeline Inspection only if their data is stored natively on the Salesforce Platform.

**How:** To add the Activity column to the Pipeline Inspection view, click the gear icon and select **Select Fields to Display**. From the Available Fields area, move Activity into the Visible Fields area and click **Save**.

![The Select Fields to Display window in Pipeline Inspection, with Activity selected as a visible field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/sales/pipeline_inspection_visible_fields.png)

After adding the column, sellers can hover over a segment to view activity summaries or drill into activity details in the side panel.

![The Activity column in Pipeline Inspection, showing outbound activities that occurred on a certain day. The side panel shows a detailed list of the activities.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/sales/pipeline_inspection_activity_column.png)

#### See Also

- [_Salesforce Help:_ See Deal Engagement at a Glance in Pipeline Inspection](https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_deal_engagement_activity_heatmap.htm&language=en_US)