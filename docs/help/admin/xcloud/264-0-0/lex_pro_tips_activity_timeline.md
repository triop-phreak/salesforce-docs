---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb509d0b5d70f5363bd8698b48d94e1ae763974f5241d79d9816f71fac580a96
title: Manage Activities with the Activity Timeline
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/lex_pro_tips_activity_timeline.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.lex_pro_tips_activity_timeline.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a113cc567844ced8bd9dcdf3cb8405764b3ee478aee5980fd5a1a90d233be7c
description: Keep track of all your activities with the activity timeline in Lightning Experience. All the key details for each task, meeting, logged call, and sent email are bundled together, and you can quickly log calls, create tasks, send emails, and more from the handy composer.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Manage Activities with the Activity Timeline

Keep track of all your activities with the activity timeline in Lightning Experience. All the key details for each task, meeting, logged call, and sent email are bundled together, and you can quickly log calls, create tasks, send emails, and more from the handy composer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer </strong>Editions</td></tr></tbody></table>

The activity timeline provides easy-to-scan summaries of past, present, and future activities on accounts, cases, claims, contacts, contracts, insurance policies, leads, opportunities, and activity-enabled custom objects.

![The Activity Timeline.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/lex_new_activity_timeline.png)

Click the arrow next to an individual activity (1) for a closer look at its description and comment fields. Or click **Expand All** (2) to see details for all activities in the timeline. You can choose to see only the activities that matter by filtering your timeline (3).

You can’t configure the first two rows of the activity timeline, but they were designed with sales rep performance in mind. For tasks, the first row (1) displays the task’s subject and due date. For events, it shows the subject and start date. And for logged calls and sent emails, it shows the subject and the logged or sent date. The second row (2) summarizes the activity. The summary is automatically generated to show the most useful information for the current context.

## Customize the Activity Timeline

Salesforce admins can customize what users see in the details section (3) by changing the compact layout for the current object. The details section is visible when an activity is expanded and includes fields from the activity’s compact layout.

![An expanded meeting item in the Activity Timeline.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/lex_new_activity_timeline_expanded.png)

To customize the activity timeline:

- Review [Activity Timeline Customization Considerations](https://help.salesforce.com/s/articleView?id=platform.activity_timeline_customization_considerations_lex.htm&language=en_US).
- Follow the steps in [Customize the Fields that Display on Tasks in the Activity Timeline](https://help.salesforce.com/s/articleView?id=sales.tasks_customize_fields.htm&language=en_US).
- Check out [Create Compact Layouts](https://help.salesforce.com/s/articleView?id=platform.compact_layout_create.htm&language=en_US) for more details on customizing activity details.
- View [Notes on Compact Layouts](https://help.salesforce.com/s/articleView?id=platform.compact_layout_notes.htm&language=en_US) to avoid complications.