---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 749d9edf86cf71a4079f3a2614c344caca060277c2ac0c146b2f6042e243b45d
title: Marketing Enhancements for Starter and Pro Suite
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/starter_prosuite_rn_2024_spring_release_marketing.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.starter_prosuite_rn_2024_spring_release_marketing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a87e82fddf2ad0f9212649fafff49cbc23d489c91b7e69f46746c4e3a69deed4
description: Learn about updates to campaigns and flows so you can monitor and manage their activity.
products:
  - Cross Cloud
release: "264"
---
# Marketing Enhancements for Starter and Pro Suite

Learn about updates to campaigns and flows so you can monitor and manage their activity.

## Manage Campaigns More Effectively with Flow Updates

A new campaign layout makes it easier to see all of the emails in a series, and organizes campaign details and performance on a left sidebar for persistent access. This feature is available for Starter and Pro Suite in February 2024.

![Campaign layout shows Flows sidebar and two emails in the Content pane.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/easy/images/starter_campaign_layout.png)

Here are other updates to campaign flows:

- Message Series campaigns now show a Select Audience button, so that you can select a segment without opening Flow Builder.
- When you delete a campaign, its flow is no longer deleted with it. The flow’s sharing settings revert to private, or any defined setting. To revert, you can restore the campaign from the Recycle Bin. Or, delete unwanted flows from the Flows page.
- To edit scheduled or automated emails, you can pause a running flow and hold segment members where they are. Then, activate a new flow version when the updated email is ready. When you activate the flow, choose whether to send the original email or the updated email to the people who are waiting. The campaign record continues to show the original flow version until you activate the updated flow version.
- To support evergreen campaigns, configure your flow as recurring on its Start element.
- To listen for engagement activities before triggering the next element, add a Wait Until Event element.

If you use custom permission sets in Starter and want these flow updates, add the Email invocable action to the relevant permission sets.

## Simplify Email Consent with New Merge Fields

We updated consent options for email recipients in February 2024. The Preference Manager merge field now opens a form where recipients can manage subscriptions, and the Opt Out of All Emails merge field was changed. The name is now Unsubscribe, and it’s a link that removes recipients from the related subscription with one click.