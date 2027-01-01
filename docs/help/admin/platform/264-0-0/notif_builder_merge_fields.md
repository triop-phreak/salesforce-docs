---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 134f85f36e7c9e56612eaf7dd003b801e1789087e0c386360e8298ea2fd4cc56
title: Merge Fields in Slack Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/notif_builder_merge_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.notif_builder_merge_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f6c89fe7b84c390d79e99b664f9e581c2127c2eb9b241e0f7724f68de04d6c0
description: To show record-specific information in your Slack notification, include merge fields in the notification content.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Merge Fields in Slack Notifications

To show record-specific information in your Slack notification, include merge fields in the notification content.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Merge fields automatically include values from a record in your notification. The syntax for a merge field is {!Record.Field}. The fields that you can reference depend on the object that you select for the notification.

For example, you want to include the stage name of an Opportunity record in the title of your Slack notification. First, make sure to select **Opportunity** as the object for this notification. Then, in the notification title, include the merge field {!Record.StageName}.

Merge fields are supported in the notification title, body text, and button labels. You can use merge fields to reference custom objects and custom fields.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Custom Slack notifications support only one nested level in a merge field. For example, {!Record.Field} is supported, but {!Record.ChildRecord.Field} isn’t supported.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Example

This example notification alerts Slack users about a change in the stage of an Opportunity record.

Title: Stage update to {!Record.Name}

Body Text: The stage of {!Record.Name} is now {!Record.StageName}. The estimated amount of this opportunity is {!Record.Amount}.

Button Action: View Record

Button Label: View {!Record.Name}