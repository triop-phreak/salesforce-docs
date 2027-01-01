---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9eba31fba9f5e980d0fadae50578109cd822bb34c994fb0e8ca1f419868562e
title: Set Up Unified RCS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_rcs_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11c3c189798e903fe25e857a22b4377e570c1506470cceeda6f06674d86ed7cc
description: Create an RCS channel to send rich media content to your customers. To set up an RCS channel, you must first request an RCS agent to verify your business identity, and then launch the agent in the required country.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up Unified RCS

Create an RCS channel to send rich media content to your customers. To set up an RCS channel, you must first request an RCS agent to verify your business identity, and then launch the agent in the required country.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise and Unlimited Editions for Service Cloud and Marketing Cloud Next Growth and Advanced Editions with the RCS add-on.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in Government Cloud Plus</td></tr></tbody></table>

## What is an RCS Agent?

A Rich Communication Services (RCS) agent represents your brand's verified identity in customer conversations. Similar to an SMS sender ID or long code, an agent identifies the sender but provides a more robust, branded experience, and is separate from AI agents or Agentforce bots. RCS agent appears in a customer's mobile messaging app alongside standard SMS and personal messages.

To set up an RCS agent, you create a brand profile, configure identity assets such as your company logo and colors, and complete the verification process. This verification ensures compliance with Google and mobile carrier guidelines, providing a trusted environment for customer interaction.

- **[Prepare for RCS Agent Setup](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_setup_prerequisites.htm&release=264.0.0&type=5)**  
    Before you create and launch your RCS agent, determine your regional requirements, billing category, and use case. These settings define how your agent handles data, how you’re charged, and what content you can send.
- **[Prerequisites for RCS Service Channel Setup](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_service_prerequisites.htm&release=264.0.0&type=5)**  
    Verify that your org meets these Service Cloud requirements before setting up RCS as a conversational support channel.
- **[Supported Countries and Compliance](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_supported_countries.htm&release=264.0.0&type=5)**  
    RCS messaging is supported only in specific countries, each with its own connectivity and compliance requirements.
- **[Set Up RCS Agent](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_agent_setup.htm&release=264.0.0&type=5)**  
    Configure an RCS agent for conversational messaging to make sure that you’re a verified sender.
- **[Manage RCS Consent in Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_consent.htm&release=264.0.0&type=5)**  
    Unified Messaging manages consent to the RCS channel with communication subscriptions. If a recipient opts out of an RCS channel, they opt out of all communication subscriptions that are mapped to that RCS channel and agent.
- **[RCS Consent Keywords](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_consent_keywords.htm&release=264.0.0&type=5)**  
    Use this information to create your opt-in, opt-out, and help text for your RCS messages.
- **[Set Up Conversational RCS Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_conversation.htm&release=264.0.0&type=5)**  
    Conversational RCS enables two-way messaging by connecting customers to bots and agents directly through your RCS agent. By using Omni-Channel routing and Einstein Bots, you can automate responses or route the conversation to AI agents.
- **[Create Messaging Components for RCS](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_guided_actions.htm&release=264.0.0&type=5)**  
    Messaging components define the interactive content that your support reps and Agentforce agents send in RCS conversations. RCS uses the Guided Actions component type, which presents tap-to-reply suggestion buttons that guide the customer's next action. Create at least one component before your channel goes live.
- **[Supported Inbound Message Formats for RCS](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_supported_inbound_formats.htm&release=264.0.0&type=5)**  
    Review the message formats that customers can send to your support reps and Agentforce agents through RCS.
- **[Verify the RCS Support Rep Experience](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_verify_rep_experience.htm&release=264.0.0&type=5)**  
    After setup, verify that inbound RCS messages appear correctly in the Service Console.
- **[RCS Billing and Message Types](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_billing_message_types.htm&release=264.0.0&type=5)**  
    Your RCS billing depends on the type of content that you send and how your message is routed. The Usage Type in your rate table shows how the system categorizes each delivered message.
- **[RCS Considerations and Limits](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_considerations_limits.htm&release=264.0.0&type=5)**  
    Review these limitations and constraints before deploying RCS to your support reps.
- **[Frequently Asked Questions](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_faq.htm&release=264.0.0&type=5)**  
    Get answers to common questions about setting up and sending Rich Communication Services (RCS) messages in Marketing Cloud Next.