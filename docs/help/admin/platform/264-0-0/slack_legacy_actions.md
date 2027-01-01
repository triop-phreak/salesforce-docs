---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1c12101075f5c9851d8ad481af5546eb80b84124f9334be5966d7452092a406
title: Slack Legacy Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/slack_legacy_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.slack_legacy_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 792a5de444be10d1c91f366975112e6bc8a94444e47c809a0e15d3f4d2edee5a
description: Legacy Slack actions are based on an outdated method of managing Slack channels, members, and messages.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Slack Legacy Actions

Legacy Slack actions are based on an outdated method of managing Slack channels, members, and messages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important See [Slack Flow Core Actions](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_slack.htm&release=264.0.0&type=5 "Manage Slack channels, channel members, and messages from flows. As your Salesforce records change, a flow can trigger changes in Slack.") for a more up-to-date way to create Flows with Slack actions.

Before using a legacy action for Slack, enable Salesforce for Slack integrations.

In Flow Builder, add an Action element to your flow. Select the **Slack** category, and search for an action.

- **[Archive Slack Channel Action (Legacy)](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_slack_archive_channel.htm&release=264.0.0&type=5)**  
    Archive a Slack channel in a Slack workspace.
- **[Check If Users Are Connected to Slack Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_slack_check_if_users_are_connected.htm&release=264.0.0&type=5)**  
    Determine whether a collection of Salesforce users is connected to a given Slack workspace.
- **[Create Slack Channel Action (Legacy)](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_slack_create_channel.htm&release=264.0.0&type=5)**  
    Create a Slack channel in a Slack workspace.
- **[Edit Slack Message Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_slack_edit_message.htm&release=264.0.0&type=5)**  
    Edit a message that was previously sent to Slack.
- **[Get Information About Slack Conversation Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_slack_get_information_about_slack_conversation.htm&release=264.0.0&type=5)**  
    Retrieve the name of a Slack channel and its archived status. Archived channels are closed to new activity, but users can still view and search an archived channel’s message history.
- **[Invite Users to Slack Channel Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_slack_invite_users_to_channel.htm&release=264.0.0&type=5)**  
    Add users connected to a given Slack app to a Slack channel or direct message.
- **[Pin or Unpin Slack Message Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_slack_pin_or_unpin_message.htm&release=264.0.0&type=5)**  
    Pin or unpin a message in a Slack channel or direct message. Pin messages so that they’re readily available from the conversation header.
- **[Send Message to Launch Flow Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_slack_send_message_to_launch_flow.htm&release=264.0.0&type=5)**  
    Send a message to a Slack channel, direct message, or the Messages tab of a Slack app that includes a button that a recipient can use to launch a screen flow.
- **[Send Slack Message Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_slack_send_message.htm&release=264.0.0&type=5)**  
    Send a message to a Slack channel, direct message, or the Messages tab of a Slack app.