---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6db3b9b271ac806f8dab6d4068fe9c470522395274f745a899419097172b282
title: Power AI Workflows for Einstein Conversation Insights with Invocable Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/ci_ia.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.ci_ia.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7fc307c67281089e8520164c2d3af2020c5b2eadb08ef56841f84af090f8c2d
description: Use different invocable actions to get more out of your customer conversations. Harness these conversations to create sales agents, or draft sales emails and personalized pitches with a single click. For Einstein Conversation Insights, the available actions include Explore Conversation, Get Conversation Transcript, and Get Conversation Intelligence.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Power AI Workflows for Einstein Conversation Insights with Invocable Actions

Use different invocable actions to get more out of your customer conversations. Harness these conversations to create sales agents, or draft sales emails and personalized pitches with a single click. For Einstein Conversation Insights, the available actions include Explore Conversation, Get Conversation Transcript, and Get Conversation Intelligence.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Einstein Conversation Insights, which is available in <strong>Starter</strong>, <strong>Pro</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Sales</strong> Editions</td></tr></tbody></table>

## How can these actions help my sales teams?

There are innumerable ways you can use these actions to help. Some prominent examples include:

- Use conversation content to quickly draft sales emails that include relevant details.
- Send a recap of a call as an email to all the internal users who participated in a call.
- Get relevant call information about conversation intelligence details such as customer challenges, competitor mentions, and generative and custom insights configured for your organization.
- And do whatever you want with quick access to conversation transcripts.

## What exactly are invocable actions anyway?

Invocable actions offer a way for Salesforce admins and developers to create actions in a consistent way. With invocable actions, internal and external developers can implement any type of action, whether it's posting on Chatter or invoking an Apex class.

Invocable actions can appear in Flow Builder, Apex, REST API, Prompt Builder, or Agentforce.

Salesforce admins can access invocable actions in Flow Builder. From Setup, enter Flows in the Quick Find box, then select **Flows**.

## Explore Conversation

The Call Explorer feature allows users to ask questions about voice and video calls. Gather information about a call, such as product mentions or outstanding customer questions. Answers are provided based on the conversation transcript using generative AI. With the Explore Conversation invocable action, you can automatically embed this feature in your teams’ existing processes.

## Get Conversation Transcript

Use the Get Conversation Transcript invocable action to harness conversation data in Flow Builder, Apex, and REST API. Use this information to automate record updates and risk escalation, or generate call recaps based on voice and video call conversations. Get access to the raw transcript to get the vendor transcript earlier, or get the processed transcript that includes more call details provided during processing.

## Get Conversation Intelligence

Create flows and use other methods to automatically get information about call summaries and call insights (including automatic insights, keyword insights, and generative insights). This can include information about customer challenges, competitor mentions, and any custom insights you’ve configured.

- **[Explore Conversation Invocable Action](https://help.salesforce.com/s/articleView?id=sales.ci_ia_explore_conv.htm&release=264.0.0&type=5)**  
    The Call Explorer feature allows users to ask questions about voice and video calls. Gather information about a call, such as product mentions or outstanding customer questions. And with the Explore Conversation invocable action, you can harness this power through Flow Builder, Metadata API, REST, Apex, and Agentforce.
- **[Get Conversation Transcript Invocable Action](https://help.salesforce.com/s/articleView?id=sales.ci_ia_get_conv_transcript.htm&release=264.0.0&type=5)**  
    Use the Get Conversation Transcript invocable action to harness conversation data in Flow Builder, Apex, and REST API. Use this information to automate record updates and risk escalation, or generate call recaps based on voice and video call conversations. Get access to the raw transcript to get the vendor transcript earlier, or get the processed transcript that includes more call details provided during processing.
- **[Get Conversation Intelligence Invocable Action](https://help.salesforce.com/s/articleView?id=sales.ci_ia_get_conv_intel.htm&release=264.0.0&type=5)**  
    Create flows and use the REST API and Apex to get information about call insights and call summaries. This can include information about customer challenges, competitor mentions, and any custom insights you’ve configured.
- **[Post Call Automation Best Practices](https://help.salesforce.com/s/articleView?id=sales.ci_ia_best_practices.htm&release=264.0.0&type=5)**  
    Make the most of your AI workflows for your conversation data by considering these best practices and nuances.