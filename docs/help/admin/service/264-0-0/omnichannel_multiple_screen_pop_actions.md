---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8c689db5e6315698947ee5846d5b661b86f1cd5168fddf4cdf8aee2dc5ff265
title: Using Multiple Add Screen Pop Actions in an Omni-Channel Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_multiple_screen_pop_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_multiple_screen_pop_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d22d363c7d7e9bafc5fea702071dd5745ffb9cef36b1ce71d48cd0d332ca469
description: You can chain multiple Add Screen Pop actions together in the same flow. For example, add one action to open records regardless of which queue or support rep the work is routed to. Then, add another action to open additional records based on who the work is routed to.
products:
  - Service Cloud
release: "264"
---
# Using Multiple Add Screen Pop Actions in an Omni-Channel Flow

You can chain multiple Add Screen Pop actions together in the same flow. For example, add one action to open records regardless of which queue or support rep the work is routed to. Then, add another action to open additional records based on who the work is routed to.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

To send screen pop instructions from all Add Screen Pop actions to the Route Work action, pass the instructions from each Add Screen Pop action to the next one in the flow. Then, pass the last Add Screen Pop action’s instructions to the Route Work action.

To understand how this process works, let’s look at an example. This sample flow accepts the customer order number as input from the IVR. The first Add Screen Pop action opens the contact and account records for the caller. If the caller provides an order number, the second Add Screen Pop action opens a third record, the order record associated with the order number.

![This flow has two back-to-back Add Screen Pop actions and a Route Work action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/omnichannel/omnichannel_multiple_screen_pops.png)

The screen pop instructions from first Add Screen Pop action (1) is passed to the second Add Screen Pop action (2). The second action passes the aggregated instructions from both Add Screen Pop actions to the Route Work action.

To pass the instructions from the first Add Screen Pop action to the next, in the Set Collection Variable field of the second Add Screen Pop action, select the output from the first Add Screen Pop action. In general, use this variable to append the output from the previous screen pop action and pass the results to the Route Work action.

![The output of the first Add Screen Pop action is being passed as input to the second Add Screen Pop action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/omnichannel/omnichannel_pass_screen_pop_instructions.png)

Next, pass these screen pop instructions from the second Add Screen Pop action to the Route Work action. Only the screen pop instructions passed to the Route Work action open records when the work is routed to the rep.

![The second Add Screen Pop action's output is passed as input to the Route Work action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/omnichannel/omnichannel_pass_screen_pop_instructions_route_action.png)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_important.png)

Important All Add Screen Pop actions combined can open a total of three records. If they’re set up to open more than three, the flow stores the screen pop instructions for the first three records and ignores the rest. Also, you can enable the Focus toggle for only one record in an Add Screen Pop action. If the Focus toggle is enabled for multiple Add Screen Pop actions, the last-defined Focus setting takes precedence.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)

Tip If you add multiple Add Screen Pop actions in a flow, define a collection variable to store all screen pop instructions.