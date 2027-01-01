---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c71f95964ff6882def3c96a8ebdfd6896a5b1f9639d097c58eacd92f7ba6eb8
title: Activity Timeline Customization Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/activity_timeline_customization_considerations_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.activity_timeline_customization_considerations_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 055d91c1515b9f33700ccb913d05edc4ddf3d4623ce88ba8a879dc888a4e2ef7
description: Explore the changes that you can make to the activity timeline.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Activity Timeline Customization Considerations

Explore the changes that you can make to the activity timeline.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note If Enhanced Email isn’t enabled, emails aren’t saved as tasks and don’t appear on the activity timeline.

The activity timeline shows activities associated via the name field (such as contact, lead, or person account) and the related to field (such as account and opportunity). Custom lookups appear in their own related list on the related object record.

Tasks and all-day events have an implicit due date of midnight of the last day of the event. Multi-day events end on midnight of the last day of the event.

On the detail page for objects that support activities, Lightning Experience doesn’t show the Open Activities or Activity History related lists along with other related lists. It shows the activity timeline instead.

In some Salesforce orgs, page layouts or record types need adjustments to prevent tabs from disappearing from the activity composer. Also, if you customize the display and order of fields in the activity timeline, be aware of the behavior of certain fields.

You can customize the activity timeline by using the Lightning App Builder.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Put the activity timeline component at the bottom of a layout, with no other components beneath it.

Activity Summary

The second row of an activity in the activity timeline is a summary of the activity. Key fields provide a quick context about the activity.

Display and Order of Fields

In the activity timeline, you can customize the display and order of fields when an activity is expanded for events, tasks, logged calls, voice calls, and video calls.

Do this customization using event and task compact layouts. Even if you remove certain fields from a compact layout, they remain in the activity timeline because they contain essential activity information.

For example, suppose that you remove the due date, the date and time, or the task status fields from a compact layout. The event start date and time, the task checkbox, the task due date, and the call logging date still appear on activities in the activity timeline.

The description field for events and the comments field for tasks also always appear in the activity timeline, although they aren’t available in the compact layout. The remaining fields visible in the activity timeline reflect the fields that you include in the compact layout.

Custom Fields

Custom fields added to the compact layout don’t appear in the activity timeline.

Task and Event Compact Layouts

For compact layouts for tasks and events, these considerations also apply:

- The first field is always skipped.
- If a record doesn’t have data for a field, the field is skipped.

Icons

The icons for activity types (such as events, tasks, logged calls, voice and video calls, and email) in the activity timeline aren’t customizable.

Shared Activities

When shared activities isn't enabled, an activity can appear on the timeline of multiple records of different types. For example, a task can appear on the timeline of a related account, contact, and opportunity regardless of the shared activities setting.

## Activity Timeline in the Salesforce Mobile App

The activity timeline is available in the Salesforce mobile app for iOS and Android. It's enabled by default on the supported record types: accounts, contacts, leads, and opportunities. Filter and search aren't supported on mobile.

You can turn off Activity Timeline on the app for all users by adding a connected app custom attribute. In Setup, enter Connected Apps in the Quick Find box, select **Manage Connected Apps**, then click the name of the connected app you want to modify. In the Custom Attributes section on the connected app page, click **New**. Enter DISABLE\_ACTIVITY\_TIMELINE for the attribute key and “true” for the attribute value.

#### See Also

- [Sorting in the Activity Timeline](https://help.salesforce.com/s/articleView?id=sales.activitytimeline_sorting_parent.htm&release=264.0.0&type=5 "Both upcoming and overdue activities and past activities can have different sort orders.")
- [Use Enhanced Email for More Email Functionality](https://help.salesforce.com/s/articleView?id=sales.emailadmin_enhanced_email_overview.htm&release=264.0.0&type=5 "Enhanced Email gives you and your users a ton of email functionality to better drive your business processes, including the ability to relate emails to other records, add custom fields to emails, use triggers with emails, modify the email layout, and manage emails using the Salesforce API. You also get a new and improved email detail page that shows emails in their original format.")
- [_Lightning Experience Pro Tip_: Tailor the Activity Timeline for Your Lightning Experience Users](https://admin.salesforce.com/tailor-activity-timeline-lightning-experience-users)
- [_Knowledge Article_: Link custom Lookup fields from activities to other records](https://help.salesforce.com/articleView?id=000339282&type=1&mode=1&language=en_US)