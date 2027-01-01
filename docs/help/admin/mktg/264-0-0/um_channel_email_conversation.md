---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b47cc5d90f9041373e5caf6b8a1fdef96b3b1e5ef56ecab4e0f04f51d48e8367
title: Implement Conversational Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_email_conversation.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_conversation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 835acc39df4a7de2a77ea1747ab6bc0dcf5176b319fa53cbeec887561f97f386
description: Conversational Email enables two-way engagement in Marketing Cloud Next. You can configure outbound messages to accept replies. The system evaluates replies to determine intent and triggers automated actions or routes conversations to AI agents or human reps within the same email thread.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Implement Conversational Email

Conversational Email enables two-way engagement in Marketing Cloud Next. You can configure outbound messages to accept replies. The system evaluates replies to determine intent and triggers automated actions or routes conversations to AI agents or human reps within the same email thread.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Advanced</strong> Edition</span></td></tr></tbody></table>

For more information about Conversational Email and the related use cases, see [Conversational Email in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_conversational_email.htm&type=5&language=en_US).

After you send two-way campaign messages, review replies and conversations with Conversation Insights on the campaign Performance tab. See [Track Conversational Campaign Engagement with Conversation Insights](https://help.salesforce.com/s/articleView?id=mktg.mktg_conversation_insights.htm&type=5&language=en_US).

To implement Conversational Email, you must configure Marketing Cloud Next, Agentforce, and Service Cloud to ensure that inbound replies are received, processed, and routed correctly.

Here's a table that lists the tasks you complete to implement Conversational Email.

 
| Task | Details |
| --- | --- |
| [Configure the human rep escalation experience](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_configure_human_rep_escalation_exp.htm&type=5&language=en_US) | Set up the Service Cloud workspace and Omni-Channel routing rules so human reps can take over conversations when escalation occurs. |
| [Set up Service Agents for Conversational Email](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_set_up_agents_conv_email.htm&type=5&language=en_US) | Define the Agentforce Service agent that handles inbound replies, including supported subagents, response guidelines, and approved templates. |
| [Set up Conversational Email in Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_set_up_conv_email.htm&type=5&language=en_US) | Activate conversational capabilities for sender addresses and configure filtering rules for auto-replies, out-of-office responses, and unsubscribe requests. |
| [Create a Conversational Email campaign](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_set_up_conv_email_campaigns.htm&type=5&language=en_US) | Build the customer journey in Marketing Cloud Next by using Flow Builder to send outbound emails, listen for replies, and initiate routing logic. |
| [Monitor engagement and routing outcomes](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_monitor_conv_engagement.htm&type=5&language=en_US) | Use Analytics and Data 360 reports to review response rates, resolutions, and agent escalations. |

- **[Configure the Human Rep Escalation Experience](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_configure_human_rep_escalation_exp.htm&release=264.0.0&type=5)**  
    You must configure the human escalation experience before enabling conversational email. Configuring the human escalation experience ensures that end-users or customers can reach a human representative when the Agentforce agent can’t resolve an inquiry. Escalated emails are ongoing conversations that transfer from an Agentforce agent to a human rep’s queue. Escalation occurs when a user needs complex support, requests human assistance, or meets specific routing criteria.
- **[Set Up Service Agents for Conversational Email](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_set_up_agents_conv_email.htm&release=264.0.0&type=5)**  
    The Agentforce agent powers your automated conversations. Before routing email replies, configure an Agentforce Service agent that supports email conversations. This setup ensures responses follow approved templates and comply with legal and brand guidelines. The agent uses these templates to generate consistent, compliant email responses.
- **[Set Up Conversational Email](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_set_up_conv_email.htm&release=264.0.0&type=5)**  
    After defining your Agentforce Service agent, enable conversational capabilities on the specific From Address used in your marketing campaigns. You must enable each From Address you want to use for conversational email.
- **[Set Up Conversational Email Campaigns](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_set_up_conv_email_campaigns.htm&release=264.0.0&type=5)**  
    Marketers use Flow to design conversational journeys that respond dynamically to customer replies. Before creating a campaign, ensure that an Agentforce agent is available to handle replies.
- **[Monitor Conversational Engagement](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_monitor_conv_engagement.htm&release=264.0.0&type=5)**  
    After your conversational campaigns are active, use real-time monitoring and historical reporting to track the health of your interactions. You can use the Command Center to monitor active and completed conversational engagements, review escalation activity, and track agent performance.
- **[Trust and Compliance in Conversational Email](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_trust_compliance_conv_email.htm&release=264.0.0&type=5)**  
    Conversational Email includes controls to support user consent management and AI disclosure requirements.