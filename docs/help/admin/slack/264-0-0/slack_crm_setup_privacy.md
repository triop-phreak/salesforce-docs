---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 819c009a48d0c371145fa9ada1721f56df5ea29e177ea28103c90e08f0ca0f4a
title: Set Record Detail Security for Your Salesforce Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_crm_setup_privacy.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_crm_setup_privacy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a28fb9cf5f62cab024a229223c99581360f88e0063b577bce67f4b509291cfe
description: From Salesforce Setup, you can set the level of detail for Salesforce record previews in Slack. At this time, this setting affects the Sales Cloud for Slack app only.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Set Record Detail Security for Your Salesforce Apps

From Salesforce Setup, you can set the level of detail for Salesforce record previews in Slack. At this time, this setting affects the Sales Cloud for Slack app only.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.</td></tr></tbody></table>

From Setup, in the Quick Find box, enter Slack, and then select **Enable Slack for Salesforce**. Choose one of these two settings.

- Show object type only: The most secure option for data privacy. For example, if there’s a change to a Salesforce record that results in a Slack notification, Slack members see only the key fields and no record name. Users with access to the record can view more details.
- Show record name: Includes the record name and key fields, even to users who don’t have access in Salesforce. Users with Salesforce access can get more details about the record.