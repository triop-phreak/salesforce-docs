---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db1361beda1f2de5e0c62dea5571805b76b04c3ed5a398de75d1dd351ceeec18
title: Reduce Support Rep Handling Time with Conversation Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_conversation_intelligence.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_conversation_intelligence.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06fa1febc79f4ec733ccfb5fce3f884e548ae8520aee0d0fdadc148299cf5fa4
description: Automatically trigger actions based on intelligence signals from your telephony system or keywords mentioned by support reps or customers. To help your support reps during conversations with customers, you can create a rule that sends notifications to a supervisor and a support rep, displays recommendations to support reps, or runs processes in the background. For example, create an action that recommends that the support rep offer a discount if the customer asks to cancel the service due to a poor customer experience.
products:
  - Service Cloud
release: "264"
---
# Reduce Support Rep Handling Time with Conversation Intelligence

Automatically trigger actions based on intelligence signals from your telephony system or keywords mentioned by support reps or customers. To help your support reps during conversations with customers, you can create a rule that sends notifications to a supervisor and a support rep, displays recommendations to support reps, or runs processes in the background. For example, create an action that recommends that the support rep offer a discount if the customer asks to cancel the service due to a poor customer experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

In this example, the support rep sees a suggestion to discount the service by 20% based on the current conversation with the customer.

![The Next Best Action component suggests what a support rep should do given the current state of the conversation with the customer.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/voice_intelligence/voice_nba_recommendation_in_voice_call_page.png)

- **[Automatically Trigger an Action Based on Detected Keywords](https://help.salesforce.com/s/articleView?id=service.voice_trigger_action_with_keywords.htm&release=264.0.0&type=5)**  
    Create a Conversation Intelligence rule to trigger an action when a support rep or customer speaks or types a keyword on the phone or in a message. Sample actions include sending notifications to a supervisor and a support rep, displaying recommendations to support reps, and running processes in the background. For example, create an action that recommends that the support rep offer a discount if the support rep says “cancel your service.”
- **[Taking Action Based on Intelligence Signals](https://help.salesforce.com/s/articleView?id=service.voice_intelligence_take_action_on_signals.htm&release=264.0.0&type=5)**  
    Automate actions based on intelligence signals detected by your telephony system. For example, if your telephony system detects that the customer is unhappy during a support call, Salesforce Voice can show a Next Best Action recommendation. The recommendation can suggest that the support rep offer a 20% discount based on the detected signal and their customer loyalty information.
- **[Set Up a Next Best Action](https://help.salesforce.com/s/articleView?id=service.voice_conversation_intelligence_nba.htm&release=264.0.0&type=5)**  
    If you created a rule that triggers a next best action, set up an Einstein Next Best Action component to show recommendations to support reps based on keywords during a conversation or intelligence signals from your telephony system. To determine which recommendation to show a support rep, the Next Best Action component evaluates an incoming signal using the predefined action strategies.
- **[Set Up an Autolaunched Flow](https://help.salesforce.com/s/articleView?id=service.voice_conversation_intelligence_autolaunched_flow_setup.htm&release=264.0.0&type=5)**  
    Use autolaunched flows to run business processes. In this case, use a no-trigger autolaunched flow, which runs in the background and doesn’t require an event to trigger it. To specify when to run the autolaunched flow, define the conditions in the flow.