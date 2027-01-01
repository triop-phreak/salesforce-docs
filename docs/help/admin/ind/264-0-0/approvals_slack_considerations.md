---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 914e05018cc4ea068ebb6ac0529866bbeb9c0d2474b334b9028511cee67d9ba5
title: Considerations for Approvals in Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/approvals_slack_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.approvals_slack_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec50ff3b2a8c194333b4db951e87cc958014ffbbb4afa38c1785e1a55f2bc486
description: Keep these considerations in mind when working with approvals in Slack.
products:
  - Revenue Cloud
release: "264"
---
# Considerations for Approvals in Slack

Keep these considerations in mind when working with approvals in Slack.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Advanced Approvals or Flow Approval Processes is enabled</td></tr></tbody></table>

- Slack channel notifications for approval requests are only available in Advanced Approvals.
- If an assigned group or queue has no active members, Slack notifications aren't sent for that step.
- AI-generated summaries from Dynamic Approval Notifications are not included in channel posts.
- When an approval work item is completed, you can't review again regardless of the channel used.
- Delegates don’t receive approval notifications in Slack.
- For Flow Approval Processes, Slack notifications for groups and queues are supported for up to 100 active members. If the group or queue exceeds this limit, no members receive a Slack notification for that step. This limit doesn't apply to unanimous group approval steps in Advanced Approvals.