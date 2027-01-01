---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c78899b27472a1a77cc79c988cb4050370de8a215832bd69c15f139a99854dab
title: Slack Channels for Nonprofit Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npc_slack_channels.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npc_slack_channels.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84e6195473155de0b3955f2237cb13e0e17937dc43234dab727407c3432027ac
description: Integrate Nonprofit record pages with Slack channels for real-time collaboration. Communicate directly within a record page and keep all team members connected, because conversations are accessible in both Salesforce and Slack.
products:
  - Nonprofit
release: "264"
---
# Slack Channels for Nonprofit Cloud

Integrate Nonprofit record pages with Slack channels for real-time collaboration. Communicate directly within a record page and keep all team members connected, because conversations are accessible in both Salesforce and Slack.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions with Nonprofit Cloud.</td></tr></tbody></table>

With Salesforce Channels in Nonprofit Cloud, you can connect with teammates across Salesforce and Slack, meeting them where they work best. CRM users can use the Slack Channel Lightning web component on the record page to add to the conversation. Slack users see a preview of record details in the dedicated channel and can respond to the conversation directly in Slack.

These objects are good candidates for Salesforce Channels in Nonprofit Cloud:

- Objects that endure for months or years with your teams, such as Program or Account.
- Objects that are for short-term tasks and involve collaboration with subject matter experts, such as Incident or Gift Refund.
- Objects that require more complex coordination and collaboration, such as Care Plan or Application.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/images/icon_important.png)

Important Update your Slack Integration User permission set to give access to the objects that you want to integrate with Slack before you set up Salesforce Channels. See [Enable Object Permissions in Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_objects_and_fields.htm&language=en_US).

Users inherit permissions from Salesforce. Anyone can be a member of a Salesforce Channel, regardless of their CRM license, but they can't interact with the record or view the details tab. Users with Salesforce licenses can view details in work previews.

To set up Salesforce Channels in Nonprofit Cloud, see [Set Up Salesforce Channels in Your Org](https://help.salesforce.com/s/articleView?id=slack.slack_salesforce_channels_setup.htm&type=5&language=en_US).