---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3bb2b199c46af069970813896efc1ee0210bba6db015aface37a6ebad89256fb
title: Create a Synchronous Chat Experience in Enhanced Chat
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/miaw_synchronous.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.miaw_synchronous.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8182e8eeca228f560bb160971cd9a85a2ead7b1952d2f0609a1b0d897b6700bc
description: Enhanced Chat provides an asynchronous chat experience, which allows the end user to start, stop, and resume the same conversation when it’s convenient. However, Enhanced Chat also supports synchronous conversations with a clear beginning and end.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Create a Synchronous Chat Experience in Enhanced Chat

Enhanced Chat provides an asynchronous chat experience, which allows the end user to start, stop, and resume the same conversation when it’s convenient. However, Enhanced Chat also supports synchronous conversations with a clear beginning and end.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions.</a></td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <a name="miaw_synchronous__d1294e335"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="miaw_synchronous__d1294e335" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            <strong>This article applies to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat and Enhanced Web Chat channels</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
            <strong>This article doesn’t apply to:</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced WhatsApp, Enhanced Facebook Messenger, Enhanced SMS, Enhanced Apple
            Messages for Business, Enhanced LINE, and Bring Your Own Channel</td>

        </tr>
      </tbody>
    </table>

## What Is Synchronous Chat?

A synchronous chat experience is a real-time conversation with a beginning and end. Each participant is present when the conversation starts, and both remain engaged for real-time interaction. In a customer support scenario, a time period can occur during which the end user waits for an available service rep to join the conversation. In addition, a scenario can occur in which an end user can’t start a conversation because no reps are available. A synchronous chat experience is like a digital version of a customer service phone call.

In asynchronous chat, participants aren’t required to be present at the same time. An end user can send a chat and then perform other tasks while waiting for a response. Service reps can handle several conversations simultaneously. For business use cases where real-time interactions aren’t critical or where a high volume of simultaneous incoming chats are expected, asynchronous chat is highly effective.

## Compare Synchronous and Asynchronous Chat

If you’re still deciding which type of chat experience to create for your end users, consider the pros and cons of synchronous versus asynchronous.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91053e115">Chat Experience</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91053e118">Pros</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91053e121">Cons</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Chat Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d91053e115 ">Synchronous </td>

            <td data-label="Pros" class="slds-cell-wrap" style="vertical-align:top;" headers="d91053e118 ">
              <ul>
                <li>Conversations have a defined end, which helps with service rep productivity
                  metrics.</li>

                <li>Interactions occur in real time.</li>

              </ul>
            </td>

            <td data-label="Cons" class="slds-cell-wrap" style="vertical-align:top;" headers="d91053e121 ">
              <ul>
                <li>Reduces the number of concurrent sessions that a rep can manage.</li>

                <li>The end user can be required to repeat their question after the conversation
                  ends or disconnects.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Chat Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d91053e115 ">Asynchronous</td>

            <td data-label="Pros" class="slds-cell-wrap" style="vertical-align:top;" headers="d91053e118 ">
              <ul>
                <li>A full conversation history is available to the service rep for context.</li>

                <li>Each rep is able to manage a higher number of concurrent sessions.</li>

              </ul>
              <ul>
                <li>It’s appropriate for use cases that don’t require immediate action or
                  resolution.</li>

              </ul>
            </td>

            <td data-label="Cons" class="slds-cell-wrap" style="vertical-align:top;" headers="d91053e121 ">
              <ul>
                <li>It’s not appropriate for emergency or real-time use cases.</li>

                <li>To make sure that chat history doesn’t get exposed to unauthorized parties,
                  additional setup work is required.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Tools to Help Set Up a Synchronous Workflow

Because synchronous chat is all about real-time interactions, it's important to think about the lifecycle of the conversation. Specifically:

- How to manage chat requests outside of business hours.
- How to set wait time expectations during business hours.
- How the conversation ends.

## Manage Requests Outside of Your Business Hours

In an ideal situation, a service rep is available to answer your customer’s question. However, it’s not always the case. Some companies have strict business hours when reps are available. Others want to prevent end users from excessive wait times by capping the number of queued chats.

If all your service reps work during one set of business hours, adding business hours to your Embedded Service deployment configuration prevents conversations from being initiated when reps aren’t working. Business hours create a clean cut-off point where the entrance to the line gets closed, but end users who were already waiting can remain in the queue.

If your service reps work in tiered support teams, each during a different set of business hours, consider a more multifaceted setup.

For example, imagine a scenario where a specialist group of reps handle more technical questions than standard service reps. These specialized reps are only available from 9 AM to 5 PM, while your standard support team operates from 8 AM to 8 PM. How do you make sure that you have enough information to route the conversation to the right queue, while accounting for the different support hours?

First, allow the user to open the chat conversation window at any time. Present a pre-chat form that asks the end user to provide their contact information and indicate the topic of conversation.

When the end user clicks **Start Conversation**, the Omni flow that’s associated with your chat channel begins to execute. In that flow, you can check for business hour records that are specific for the Issue Type (Technical Support) and then choose not to route the messaging session. Instead of routing the session, create a case with the name and email address provided in the pre-chat form. Set a [variable](https://help.salesforce.com/s/articleView?id=service.omnichannel_create_reasonfornotrouting.htm&type=5&language=en_US) to explain that a case was created and an expert will respond via email when service reps are available. A process like this makes sure that your end user is able to ask their question one time instead of being forced to try again during business hours.

Alternatively, you can assign the chat to a more general queue if wait times (based on Estimated Wait Time) are too high or no one is available.

Learn more about [setting business hours](https://help.salesforce.com/s/articleView?id=service.miaw_business_hours.htm&type=5&language=en_US), [advanced routing with Omni-Channel flows](https://help.salesforce.com/s/articleView?language=en_US&id=sf.omnichannel_flows.htm&type=5) and [the reasonForNotRouting flow variable](https://help.salesforce.com/s/articleView?language=en_US&id=sf.omnichannel_create_reasonfornotrouting.htm&type=5).

## Manage Wait Times During Your Business Hours

After your end user enters the conversation and is waiting for a service rep to join, it’s important to set expectations. To show the end user how long they must wait to hear from a service rep, add Estimated Wait Time to your chat conversation window. Estimated Wait Time is based on the average time that the previous 10 conversations from the last 10 minutes waited in queue before a service rep joined. Currently, estimated wait time is available only for conversations that are routed to a queue.

If you choose not to use Estimated Wait Time, you can use a Conversation Acknowledgment auto-response component. You customize a chat that’s sent to the end user as soon as the conversation starts. You can use this component to welcome them, set expectations for a general wait time, or let them know that they can start typing a chat.

Learn more about [Estimated Wait Time](https://help.salesforce.com/s/articleView?language=en_US&id=sf.miaw_estimated_wait_time.htm&type=5) and [Auto-Response Components](https://help.salesforce.com/s/articleView?language=en_US&id=sf.messaging_components_auto_response.htm&type=5).

## Decide How a Conversation Ends

The last stage of the synchronous conversation experience is deciding how it ends.

Uphold service level agreements, such as time to resolution, by giving your support team a workflow for ending a conversation. To help service reps confirm that the conversation is over, create a chat component that asks “Have I successfully answered your question?” Configure the enhanced conversation component so that reps have a Send Messaging Component action in their toolbar. When a service rep has confirmation that no further assistance is required, they can click the End Chat button in the service console, finish after-conversation work, and then move on to their next assignment.

The end user can also end the conversation by clicking End Chat from the chat conversation menu. After an end user clicks End Chat, the service rep can’t send a manual message. You can choose to send a final message or a survey with an End Conversation auto-response component.

Those examples describe scenarios where the service rep or the end user proactively ends things. But what about a scenario where the end user stops responding? The reasons why an end user stops responding vary.

- They temporarily lose internet connectivity. (Don’t worry, users can rejoin conversations as long as their authorization token hasn’t expired.)
- They’re multitasking and haven’t returned to the conversation.
- They stepped away from their computer or phone and haven’t seen the chat.
- They decide to abandon the chat without ending the conversation.

In these situations, the service rep can manually set the conversation to Inactive. Alternatively, you can set up automatic inactivation, which sets a messaging session to Inactive status if the user hasn’t responded in a set amount of time (between 5 and 30 minutes). From there, if the end user responds, the messaging session status is set back to Waiting and the session reroutes based on the Omni Flow assigned to the channel. If the end user doesn’t respond, the messaging session status returns to Ended after 24 to 30 hours.

Learn more about [manually-send messaging components](https://help.salesforce.com/s/articleView?language=en_US&id=sf.messaging_components_parent.htm&type=5) and [automated inactivity](https://help.salesforce.com/s/articleView?id=service.messaging_auto_end.htm&type=5&language=en_US).

## Track Messaging KPIs

You can use custom report types and Data 360 reports to [monitor KPIs](https://help.salesforce.com/s/articleView?id=service.messaging_reporting.htm&release=264.0.0&type=5 "To track your support team’s messaging activity in Messaging channels, create custom report types on Messaging objects.") such as response time and handle time.