---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27b7d557f7e92b000dcb9b5035e5b2a35e9365eb65c23b69d916a5ce3d7ebecb
title: Engaged Sessions, Bot Billing, and Bot Performance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_engaged_sessions.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_engaged_sessions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73b43541a0b162632260e77549b51a9396a04f24559b9eba4a0e4dd4984b42a1
description: Use engaged sessions to track your bot use against your monthly subscription allowance and measure bot performance.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Engaged Sessions, Bot Billing, and Bot Performance

Use engaged sessions to track your bot use against your monthly subscription allowance and measure bot performance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a> for Einstein Bots.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;language=en_US" target="_blank">View supported editions</a> for Messaging.</td></tr></tbody></table>

Einstein Bots uses engaged sessions to differentiate between conversations with and without two-way interaction between your customer and your bot. An engaged session is any bot conversation where your customer sends at least one message or selects at least one menu option or choice other than the End Chat button.

All sessions on third-party channels (for example, SMS or Facebook Messenger) count as engaged sessions because a bot conversation is always initiated by your customer.

On all channels, bot-to-bot and agent-to-bot transfers count as a single engaged session. For example, when Bot A transfers the conversation to Bot B, it counts as a single engaged session against Bot A. When Agent A transfers the conversation to Bot A, it counts as a single engaged session against Bot A.

## Bot Billing

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note You receive 25 Einstein Bots conversations per month for each active Digital Engagement user. You can buy a subscription for an additional 100 Einstein Bots conversations per month for use in one org. Conversations must be used within a given calendar month and don't roll over to subsequent calendar months.

Salesforce has the right to terminate your access to Einstein Bots if there is any unauthorized use.

For billing purposes, one engaged session equals one bot conversation. Only engaged sessions count against your monthly subscription allowance. A session in which your customer ends the conversation before interacting with the bot isn’t counted as an engaged session and doesn’t count against your allowance.

To track your bot use against your monthly subscription allowance, view your engaged session count in Usage-based Entitlements. From Setup, enter Company Information in the Quick Find box, then select **Company Information**. In the Usage-based Entitlements section, find the Maximum Chatbot Engaged Sessions Allowed resource.

![The Company Information section, with Maximum Chatbot Engaged Sessions Allowed resource highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_entitlements.png)

## Bot Performance

Dig into how your customers are using your bot with engaged session metric types and reports. We provide several prebuilt standard reports that give you insight into how often customers are engaging with your bot, the average length of time customers spend talking to your bot, and more. Learn more in Salesforce Help for Einstein Bot standard bot reports.

#### See Also

- [Navigate Einstein Bot Standard Reports](https://help.salesforce.com/s/articleView?id=service.bots_service_reports.htm&release=264.0.0&type=5 "Prebuilt reports make it easy to monitor bot performance, improve conversation design, and share information with key stakeholders.")
- [Usage-Based Entitlements](https://help.salesforce.com/s/articleView?id=platform.users_understanding_tenant_usage_entitlements.htm&type=5&language=en_US)