---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4bd369b510ae7f210039f2c7f234e8f44a7d0c2f769127b926689a53a3d2d90e
title: Verify the RCS Support Rep Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_rcs_verify_rep_experience.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_verify_rep_experience.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9ca801e6bf8b3261813ca9cec35a0fa29b7e8e8dfab42c55c316d1e5a6a631a
description: After setup, verify that inbound RCS messages appear correctly in the Service Console.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Verify the RCS Support Rep Experience

After setup, verify that inbound RCS messages appear correctly in the Service Console.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions with the Digital Engagement add-on.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in Government Cloud Plus</td></tr></tbody></table>

When a customer sends an RCS message, it arrives in the rep's Omni-Channel widget alongside conversations from other channels. For more information about Omni-Channel, see [Route Work with Omni-Channel](https://help.salesforce.com/s/articleView?id=service.omnichannel_intro.htm&type=5&language=en_US).

When the rep accepts the conversation:

- The customer's contact information and recent case history appear automatically.
- Past marketing messages sent via RCS (if applicable) appear as context in the conversation transcript.
- Reps can select and send activated messaging components (such as Guided Actions with suggestion buttons) directly from the console. For details on creating components, see [Create Messaging Components for RCS](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_guided_actions.htm&release=264.0.0&type=5 "Messaging components define the interactive content that your support reps and Agentforce agents send in RCS conversations. RCS uses the Guided Actions component type, which presents tap-to-reply suggestion buttons that guide the customer's next action. Create at least one component before your channel goes live.").

To deploy an Agentforce agent to handle RCS conversations, see [Deploy Your Agent to Channels](https://help.salesforce.com/s/articleView?id=ai.agent_parent_deploy.htm&type=5&language=en_US).