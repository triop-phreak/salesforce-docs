---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 685ccdf57f18fa0f79645e6cf72b28e2bdbbed794283e9c80a774a2434e45d8a
title: Considerations and Limitations for Dashboard Widget Subscriptions in Experience Cloud Sites (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_subscriptions_for_community_users_considerations_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_subscriptions_for_community_users_considerations_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ecf7ed5a889268711a4a40c35123cd8ee119d7d8f6621129aa134806ff5b146
description: Keep these considerations and limitations in mind when subscribing to CRM Analytics dashboard widgets in Experience Cloud sites.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Considerations and Limitations for Dashboard Widget Subscriptions in Experience Cloud Sites (Beta)

Keep these considerations and limitations in mind when subscribing to CRM Analytics dashboard widgets in Experience Cloud sites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Considerations

- Subscriptions enforce row-level sharing and security rules from datasets so that community users receive only the data they can access.
- Only authenticated community users with a Customer or Partner license can subscribe to dashboard widgets. Unauthenticated guest users can't subscribe.
- If you lose access to a dashboard, your subscription becomes invalid and stops sending updates.
- Widget subscriptions are snapshots of the query at the time of subscription. They don't update if the dashboard layout or widget properties change.
- You receive subscription updates via email based on the time zone in your profile.
- Manage your subscriptions on the My Subscriptions portal page, where you can edit, pause, or cancel your schedules.
- Subscriptions are personal to you and can't be shared with other community users.

## Limitations

- To maintain performance for all users, orgs are limited to 100 subscription runs per hour.
- You can have up to 20 dashboard widget subscriptions.
- You can't subscribe to widgets powered by SOQL, Apex, Direct, or CRM Analytics Direct queries.
- Individual .csv table attachments are limited to 3 MB each. The total combined size of all attachments in a single subscription email is up to 15 MB.
- Subscriptions are unavailable for Map widgets or in dashboards created in orgs where CRM Analytics time zones are turned on.
- Subscription previews and emails don't include custom tooltips on number widgets.
- To limit overall email size, charts in subscription emails render within defined width and height dimensions.