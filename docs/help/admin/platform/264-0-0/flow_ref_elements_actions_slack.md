---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0f5a335545decfe45963ae31dbdfe311ce352540f1408b74c4b45bbad30abd4
title: Slack Flow Core Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_slack.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_slack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a73fa9354d620dd65677ee73a50badb747b754ed011ba025586a242784d04449
description: Manage Slack channels, channel members, and messages from flows. As your Salesforce records change, a flow can trigger changes in Slack.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Slack Flow Core Actions

Manage Slack channels, channel members, and messages from flows. As your Salesforce records change, a flow can trigger changes in Slack.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Slack Flow core actions run in user context. The flow has access to whatever the running user of the flow has access to.

Before using a core action for Slack, [connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack).

In Flow Builder, add an Action element to your flow. Select the **Slack** category, and search for an action.

- **[Add Users to a Slack Channel Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_slack_add_users_to_slack_channel.htm&release=264.0.0&type=5)**  
    Adds users to a channel in Slack.
- **[Archive Slack Channel Action](https://help.salesforce.com/s/articleView?id=platform.archive_slack_channel.htm&release=264.0.0&type=5)**  
    Archives a channel in Slack. Archived channels in Slack are closed to new activity, but the message history is retained.
- **[Create a Salesforce Channel in Slack Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_slack_create_salesforce_channel.htm&release=264.0.0&type=5)**  
    Creates a Slack channel associated with the Salesforce record selected in your flow. This channel becomes discoverable through other flow actions, record unfurls, and Slack list views.
- **[Create a Slack Canvas Action](https://help.salesforce.com/s/articleView?id=platform.create_a_slack_canvas.htm&release=264.0.0&type=5)**  
    Creates a canvas in Slack. A Slack canvas is a surface built into Slack where you can create and share fully-formatted content.
- **[Create Slack Channel Action](https://help.salesforce.com/s/articleView?id=platform.create_slack_channel.htm&release=264.0.0&type=5)**  
    Creates a Slack channel. Channels in Slack can be either public or private.
- **[Look Up a Salesforce Channel in Slack Action](https://help.salesforce.com/s/articleView?id=platform.look_up_a_salesforce_channel_in_slack.htm&release=264.0.0&type=5)**  
    Identifies whether a record has a corresponding Salesforce channel in Slack and provides the corresponding channel ID.
- **[Look Up a Slack User Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_slack_look_up_slack_user.htm&release=264.0.0&type=5)**  
    Identifies a Salesforce user's Slack ID.
- **[Pin Slack Message Action](https://help.salesforce.com/s/articleView?id=platform.pin_slack_message.htm&release=264.0.0&type=5)**  
    Pins a message to the top of a Slack channel.
- **[Send Message to a Slack Channel Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_slack_send_message_to_slack_channel.htm&release=264.0.0&type=5)**  
    Sends a configured message to a specific Slack channel.
- **[Send Slack Direct Message to Salesforce App Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_slack_send_slack_direct_message_to_salesforce_app.htm&release=264.0.0&type=5)**  
    Sends a configured message to a user's Salesforce app within Slack.
- **[Share Slack Canvas Action](https://help.salesforce.com/s/articleView?id=platform.share_slack_canvas.htm&release=264.0.0&type=5)**  
    Shares a canvas to a channel or direct message in Slack.