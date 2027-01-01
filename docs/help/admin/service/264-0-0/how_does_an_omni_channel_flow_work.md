---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1eab12fb3b9e7a8b76e09880ed03e630fa31cf0f14c2faf59031a3621f5d6e93
title: How Does an Omni-Channel Flow Work?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/how_does_an_omni_channel_flow_work.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.how_does_an_omni_channel_flow_work.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91bd7633cf76b8c8114628af29bad5b563dd637d2dd28da935761a620e998c5b
description: When your customer initiates a chat, voice, or messaging conversation, launch an Omni-Channel flow to route the work item to a queue, skill, service rep, or bot.
products:
  - Service Cloud
release: "264"
---
# How Does an Omni-Channel Flow Work?

When your customer initiates a chat, voice, or messaging conversation, launch an Omni-Channel flow to route the work item to a queue, skill, service rep, or bot.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

To see some possibilities of routing with an Omni-Channel flow, look at a sample flow.

![Example Omni-Channel Flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/omnichannel/omnichannel_flow_example.png)

In the previous example, the flow runs at the start of a chat conversation. The Get Records element obtains the customer’s Contact record. The Decision element checks that record for the customer’s language. The flow then executes the appropriate Route Work action based on the customer’s language. Route work to Queue 1 for an English-speaking service rep or to Queue 2 for a French-speaking service rep. Route Work actions are the last elements in a flow. Use them to route work to queues, service reps, or skills.

To understand how to route a work item, Omni Channel identifies the routing information specified in the service channel details. To route work items using an Omni-Channel flow, you have to create the flow and then assign it to the service channel. To see an example about how to assign an Omni-Channel flow to a phone channel, see [Create a Phone Channel](https://help.salesforce.com/s/articleView?id=service.voice_create_phone_channel.htm&type=5&language=en_US).