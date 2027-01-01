---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91c287260ee94a672c3ab6e79d48f6a33d0eb042b1957c0d045ee85aa2be7e9c
title: Taking Action Based on Intelligence Signals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_intelligence_take_action_on_signals.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_intelligence_take_action_on_signals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4155189b936a7b3bc3a84e69ba208dc7a0afadb33c881bd7a5ab2d369c8ca2ed
description: Automate actions based on intelligence signals detected by your telephony system. For example, if your telephony system detects that the customer is unhappy during a support call, Salesforce Voice can show a Next Best Action recommendation. The recommendation can suggest that the support rep offer a 20% discount based on the detected signal and their customer loyalty information.
products:
  - Service Cloud
release: "264"
---
# Taking Action Based on Intelligence Signals

Automate actions based on intelligence signals detected by your telephony system. For example, if your telephony system detects that the customer is unhappy during a support call, Salesforce Voice can show a Next Best Action recommendation. The recommendation can suggest that the support rep offer a 20% discount based on the detected signal and their customer loyalty information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

To trigger an action, build a flow that maps detected signals from the telephony provider to an action defined in Salesforce. This action can send notifications to a supervisor and a support rep, show a script, recommend a strategy, or complete any other action to help your support reps during their conversations. To define actions, use an Einstein Next Best Action or an auto-launched flow.

Use Next Best Action recommendations to show support reps what to do next based on the current conversation with the customer. Recommendations can be based on intelligence signals defined in your telephony system, or on keywords detected in a messaging conversation. To show recommendations based on an intelligence signal, first define a rule in your telephony system that identifies each signal. Next, add a trigger in a Conversation Intelligence rule in Salesforce. Then define the corresponding recommendation strategy and recommendations in Salesforce. Finally, to show the recommendations to support reps, add the Next Best Action component to the record page where the support reps work.

Use auto-launched flows to run small-to-complex business processes and perform quick actions, such as send an email, create a task, or create an account. These flows execute automatically in the background based on the conditions that you define in Conversation Intelligence rules in Salesforce. Conversation Intelligence supports auto-launched flows with no flow trigger.

- **[Prepare Your Telephony System for Conversation Intelligence](https://help.salesforce.com/s/articleView?id=service.voice_intelligence_prep_telephony_system.htm&release=264.0.0&type=5)**  
    Conversation Intelligence relies on signals coming from your telephony system. Complete the tasks based on your telephony provider.
- **[Automatically Trigger an Action Based on a Conversation Intelligence Signal](https://help.salesforce.com/s/articleView?id=service.voice_intelligence_rule_create.htm&release=264.0.0&type=5)**  
    Create a rule in Salesforce that triggers an action based on intelligence signals or keywords detected during a conversation. Conversation Intelligence rules work with Salesforce Voice with Telephony Providers and messaging channels, such as Enhanced Web Chat and LINE. Salesforce admins can declaratively set up Conversation Intelligence rules in a user interface. Developers can set up rules in custom components using Toolkit API and custom actions. The declarative method is the easiest way to set up rules. But the Toolkit API method allows you to develop custom rules and signal detection processes. For example, use Toolkit API to detect signals in the call transcript without using your telephony system.

#### See Also

- [Automatically Trigger an Action Based on Detected Keywords](https://help.salesforce.com/s/articleView?id=service.voice_trigger_action_with_keywords.htm&release=264.0.0&type=5 "Create a Conversation Intelligence rule to trigger an action when a support rep or customer speaks or types a keyword on the phone or in a message. Sample actions include sending notifications to a supervisor and a support rep, displaying recommendations to support reps, and running processes in the background. For example, create an action that recommends that the support rep offer a discount if the support rep says “cancel your service.”")
- [Einstein Next Best Action](https://help.salesforce.com/s/articleView?id=platform.einstein_next_best_action.htm&type=5&language=en_US)
- [Flow Types](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_type.htm&type=5&language=en_US)