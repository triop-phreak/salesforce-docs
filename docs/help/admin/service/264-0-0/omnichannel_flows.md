---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f3fe1d2034223f8983199c739997f700393dc655be0f72c10e7563ab14c49e7
title: Advanced Routing with Omni-Channel Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b1767ae6be0c854f983064ecebafcde5c4dcb3abd6ab2becd2573d75be255b2
description: Omni-Channel Flow brings all the functionality of Omni-Channel within Flow Builder. Use the power and flexibility of Flow Builder to define your routing rules and dynamically route work to the best service rep. Omni-Channel Flow unifies the routing setup for all supported channels, including voice calls, chats, messaging sessions, cases, leads, and custom objects.
products:
  - Service Cloud
release: "264"
---
# Advanced Routing with Omni-Channel Flows

Omni-Channel Flow brings all the functionality of Omni-Channel within Flow Builder. Use the power and flexibility of Flow Builder to define your routing rules and dynamically route work to the best service rep. Omni-Channel Flow unifies the routing setup for all supported channels, including voice calls, chats, messaging sessions, cases, leads, and custom objects.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

- **[How Does an Omni-Channel Flow Work?](https://help.salesforce.com/s/articleView?id=service.how_does_an_omni_channel_flow_work.htm&release=264.0.0&type=5)**  
    When your customer initiates a chat, voice, or messaging conversation, launch an Omni-Channel flow to route the work item to a queue, skill, service rep, or bot.
- **[Create an Omni-Channel Flow](https://help.salesforce.com/s/articleView?id=service.omnichannel_create_a_flow.htm&release=264.0.0&type=5)**  
    Create a flow from scratch. Or, get a headstart by creating one from an Omni-Channel flow template. The templates illustrate how to create flows that route chats, voice calls, and messages to service reps, queues, and skills. You can also use a template to create a case for each inbound call. You can customize flows built from templates to meet your business needs.
- **[Create Cases for Inbound Calls with an Omni-Channel Flow Template](https://help.salesforce.com/s/articleView?id=service.omnichannel_create_cases_with_omni_flow.htm&release=264.0.0&type=5)**  
    Save yourself time setting up this routing logic by using the Basic Routing with Case Creation template. This template identifies the caller, routes the call to a queue, creates a case for the call, and screen-pops the new case record when the service rep accepts the call. If needed, modify the Omni-Channel flow to change the default routing behavior, such as the queue.
- **[Assign an Omni-Channel Flow to a Chat Button](https://help.salesforce.com/s/articleView?id=service.omnichannel_create_chat_button_for_flow.htm&release=264.0.0&type=5)**  
    Route chats to the best service rep dynamically using the Omni-Channel routing type and Omni-Channel flows.
- **[Assign an Omni-Channel Flow to a Phone Channel](https://help.salesforce.com/s/articleView?id=service.omnichannel_route_calls_with_omni_flow.htm&release=264.0.0&type=5)**  
    Your contact center can have multiple phone channels that your customers can call, such one for Support and another for Sales. Each channel has its own phone number. To route calls in a phone channel, create the channel in the contact center and then specify the routing method for the channel. To dynamically route calls with an Omni-Channel flow, assign the flow to the channel.
- **[Assign an Omni-Channel Flow to Route Cases from Email-to-Case](https://help.salesforce.com/s/articleView?id=service.omnichannel_route_email_to_case.htm&release=264.0.0&type=5)**  
    Route cases from your customer support emails to qualified support reps with an Omni-Channel flow.
- **[Invoke an Omni-Channel Flow to Route Non-Real-Time Objects](https://help.salesforce.com/s/articleView?id=service.omnichannel_use_flow_to_route.htm&release=264.0.0&type=5)**  
    To route non-real-time objects, such as cases, leads, and custom objects, define the routing logic in an Omni-Channel flow, and then invoke the flow from a parent flow based on your business rules. For example, to trigger the flow to run when cases are created, add it as a subflow in a record-triggered flow. Or, to perform a custom transfer process, add it as a subflow in a screen flow.
- **[Considerations When Using Omni-Channel Flows](https://help.salesforce.com/s/articleView?id=service.omnichannel_flow_considerations.htm&release=264.0.0&type=5)**  
    Omni-Channel flows enable you to implement robust routing logic. To ensure work is routed as expected, review these guidelines.

#### See Also

- [Build a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build.htm&type=5&language=en_US)