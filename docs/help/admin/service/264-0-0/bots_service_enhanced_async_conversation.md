---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62de13137e833fde6feaf52fb1d0c129bc2db215f90dd0b638d5c67885803a2e
title: Conversation Design for Asynchronous Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_enhanced_async_conversation.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_enhanced_async_conversation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25a3af350a705e996ec1f3ca43f6513f5d3eb06d948c867c17e6ed33b7e80c9d
description: Because customers don’t have to respond to asynchronous components right away, these components require careful conversation design. Use asynchronous component settings and Rule conditions and actions to ensure a natural conversational experience.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Conversation Design for Asynchronous Components

Because customers don’t have to respond to asynchronous components right away, these components require careful conversation design. Use asynchronous component settings and Rule conditions and actions to ensure a natural conversational experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a> for Einstein Bots.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;language=en_US" target="_blank">View supported editions</a> for Messaging.</td></tr></tbody></table>

## Asynchronous Component Settings

When you add an asynchronous component to your bot, you can tell the bot to wait for customer input or move on to the next dialog step.

![Async settings in Step Properties panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_async_settings.png)

- Wait for customer input: The bot doesn’t continue on to any of the dialog steps following the asynchronous component until the customer responds to the component.
    
    Use this setting when you require a customer response to a component for your use case, such as authentication, a product payment, or a required form.
- Move on to the next dialog step: The bot continues through dialog steps following the component, including moving on to another dialog.
    
    Use this setting when a customer response to a component is optional for your use case, such a feedback form or a request for a donation.

When exact matching or intent recognition are enabled, the customer can enter text that redirects the bot conversation to another dialog, even when you select Wait for customer input. For example, you tell the bot to wait for customer input and the customer enters “Main Menu”. Through exact matching, the bot continues to the Main Menu dialog even though the customer hasn’t responded to the component.

If the customer returns to a component and responds to it, the bot returns to the component and moves to the next dialog step. To specify the bot’s behavior when a customer responds to an asynchronous component, we recommend adding a Rule action step after the component.

![A form component followed by a rule step](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_async_move_on_rule.png)

## Asynchronous Components and Rule Actions

When a customer navigates away from a component and returns to respond to it, the bot returns to the component and picks up at the next dialog step. To ensure that the conversation is redirected appropriately, add a Rule action step after the component. The Rule action step can be configured to fire whenever the response variable is filled.

The following Rule step includes:

- A condition that triggers the Rule step whenever the output variable for the form component is filled.
- A rule action that sends a confirmation message to reorient the customer and indicate that they’ve successfully responded to the component.

![A Rule step that sends a message](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_async_rule_message.png)

When the component is set to wait for customer input and the customer responds to the component right away, the Rule step sends a confirmation message and the bot continues to the next rule action specified in the Rule step or the next dialog step.

When a customer responds to a component later in the conversation, the bot redirects the conversation to the component and moves on to the Rule step. The Rule step sends a confirmation message and moves to the next rule action specified in the Rule step or the next dialog step. The bot doesn’t return the customer to the dialog they were in before scrolling back to the component, but you can add a rule action to a Rule step to redirect a customer to another dialog.

![A rule step that sends a message and redirects to a dialog](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_async_rule_redirect.png)

To create a dedicated dialog to use after the customer has responded to a component, consider adding a Rule dialog step at the beginning of the dialog to check whether the associated variable has been filled. If a customer who hasn’t responded to the component accidentally arrives at the dialog through exact matching or intent detection, use the Rule dialog step to redirect them to an appropriate dialog.

![A rule step that checks if variable is set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_async_rule_dedicated_dialog.png)

However you configure your asynchronous component, consider the next dialog step that appears—whether it’s the next dialog step in the same dialog or the first step of a different dialog. For example, a component immediately followed by an unrelated question can be confusing conversationally, because the customer must decide whether to respond to the component or the question and can miss the component altogether.