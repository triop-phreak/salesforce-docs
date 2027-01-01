---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22a646b92bb7b6a32dbb842b5ed791328eab4992ed27563b3eaac394459f56f4
title: Trust and Compliance in Conversational Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_email_trust_compliance_conv_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_trust_compliance_conv_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fb55ed656a96150c3ad552e446be5a02fdde95d6b653abe9c9884701c216a61
description: Conversational Email includes controls to support user consent management and AI disclosure requirements.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Trust and Compliance in Conversational Email

Conversational Email includes controls to support user consent management and AI disclosure requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Advanced</strong> Edition</span></td></tr></tbody></table>

## Unsubscribe Management

Conversational Email respects subscriber communication preferences and automatically processes unsubscribe requests.

- Supported unsubscribe methods: All existing unsubscribe methods continue to work. Subscribers can unsubscribe by using one-click unsubscribe links, list-header unsubscribe options, or a custom preference center.
- Reply-based unsubscribe: The system monitors incoming email replies for unsubscribe intent. If a subscriber replies with an unsubscribe keyword, such as Stop or Unsubscribe, the system automatically detects the request.
- Impact on active conversations: When a subscriber unsubscribes through a link, preference center, or email reply, the system removes them from the conversational flow. It then ends any active AI or human rep conversation..
- Communication subscriptions: When a subscriber unsubscribes, the system removes them from the communication subscription associated with the email campaign.
- Promotional and transactional emails: Standard unsubscribe rules apply to promotional emails. If a transactional email has conversational capabilities enabled, a reply with an unsubscribe keyword still immediately ends the active conversation thread.

## AI Disclosure Requirements

When an Agentforce agent generates a response, the message must include a disclosure indicating that AI was used.

Templates that Agentforce agents use include:

- A legal disclosure statement (for example, This message was generated using AI.)
- An AI-specific signature identifying the agent (for example, AI Marketing Agent)

## Grounded Responses

Agentforce responses are generated using approved company content, brand guidelines, and campaign context to help ensure relevance and policy alignment.

For more information about Salesforce AI trust and data protection practices, see the [Agentforce Trust documentation](https://help.salesforce.com/s/articleView?id=ai.agent_plan_risks_guardrails.htm&type=5&language=en_US).