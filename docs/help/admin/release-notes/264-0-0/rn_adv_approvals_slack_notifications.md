---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8e91068b07fd4370fe198022275a570f55abe0a122e63849bb4ad6b57e5b519
title: Extend Slack Approval Notifications to Group and Queue Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_adv_approvals_slack_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_adv_approvals_slack_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9e605cd08052012da162d8c91739f1aa8be066856940af57003440194a7222d
description: Reach every active member of an assigned group or queue via Slack notifications. Each active member receives a direct message regarding the approval request. Approval designers can also configure their approval workflows to post request notifications to a Slack channel. If you turn on Dynamic Approval Notifications, the direct message includes an AI-generated summary of the approval request. Previously, approval steps assigned to groups or queues didn't generate Slack notifications.
products:
  - Cross Cloud
release: "264"
---
# Extend Slack Approval Notifications to Group and Queue Members

Reach every active member of an assigned group or queue via Slack notifications. Each active member receives a direct message regarding the approval request. Approval designers can also configure their approval workflows to post request notifications to a Slack channel. If you turn on Dynamic Approval Notifications, the direct message includes an AI-generated summary of the approval request. Previously, approval steps assigned to groups or queues didn't generate Slack notifications.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions where Advanced Approvals is enabled.

**How:** To send group and queue notifications in a Slack channel, open your approval workflow in Flow Builder. Go to the properties panel of an approval step, and select **Send approval request to Slack channel**. Specify a Slack channel ID.

#### See Also

- [_Salesforce Help_: Approvals in Slack](https://help.salesforce.com/s/articleView?id=ind.approvals_slack.htm&language=en_US)