---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8130200f77df6bf32a385c2aff4328f46c7f836121d7e3d7c80c0615b338766e
title: Set Up Conversational Messaging for Marketing Cloud Engagement+
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mke_conversational_email_mce_mcn.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mke_conversational_email_mce_mcn.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29024f76717c32b570f45ca3f1c3721048ea7b28c62a130c9e536b7e6067cf7d
description: Turn your Marketing Cloud Engagement email campaigns into two-way conversations. This setup crosses Marketing Cloud Engagement and Marketing Cloud Next.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Set Up Conversational Messaging for Marketing Cloud Engagement+

Turn your Marketing Cloud Engagement email campaigns into two-way conversations. This setup crosses Marketing Cloud Engagement and Marketing Cloud Next.

Make sure that you have these requirements.

- A Marketing Cloud Engagement Plus Corporate or Enterprise Edition account
- Agentforce, which powers the conversational responses
- Digital Engagement or Agentforce Contact Center Digital add-on

1. [Share Email Sending Domains and From Addresses with Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mke_share_domains_mce_mcn.htm&type=5&language=en_US).
2. Go to **Setup > Unified Messaging > From Addresses** and click the Authenticated From address and see the details page.
    1. After sharing the domains, existing From Addresses from Marketing Cloud Engagement appears in the authenticated from addresses page in Marketing Cloud Next.
    2. [Activate and Configure the Agent Conversational Messaging capability.](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_set_up_conv_email.htm&type=5&language=en_US)
3. Turn on conversational capability for your sender profile in Marketing Cloud Engagement Setup.
    1. Go to **Email Studio > Sender Profiles** and open the sender profile that you want to use for conversational messaging.
    2. In Custom Reply Management Settings, select **Make this sender profile conversational**.
    3. Open the journey and update it to use the conversational sender profile, and then activate it. Don't add wait or forward actions. Replies route to the Agentforce agent automatically.
    4. Create a journey by using the conversational sender profile.
4. Replies on your journeys are automatically routed to the AI agent, which you selected in step 2.
5. To use flows to send Marketing Cloud Engagement email, build a flow that uses the [Send Marketing Cloud Engagement Email element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_send_mce_email.htm&type=5&language=en_US).
    1. To pause until the customer replies, add the **Wait Until Email Response** action, then add the **Forward to Agent** action to route the reply to an Agentforce agent.
    2. Save and activate the flow.

#### See Also

- [Implement Conversational Email in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_conversation.htm&language=en_US)