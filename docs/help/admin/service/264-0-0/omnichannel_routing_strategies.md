---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3dcf73a3b251207b0bbbd98a30b6baaa1d3de16d45f5cbab1dfe2bd083ad814
title: Choose Your Routing Strategy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_routing_strategies.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_routing_strategies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a434334fdbc98fc41ad972a02b41cefccc301a44e3a11278d587773eda0afde0
description: Selecting the optimal routing strategy is vital for efficiently managing your service reps and their workload. Review this topic to learn about the different routing strategies that Salesforce supports.
products:
  - Service Cloud
release: "264"
---
# Choose Your Routing Strategy

Selecting the optimal routing strategy is vital for efficiently managing your service reps and their workload. Review this topic to learn about the different routing strategies that Salesforce supports.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Choose one of these routing strategies to route work from your service channels.

 
| Routing Strategy | description |
| --- | --- |
| Omni-Channel Unified Routing | Omni-Channel Unified Routing streamlines your operations. It handles routing from all service channels, except Bring Your Own Channel for CCaaS. It manages all rep capacity and status directly within Salesforce Omni-Channel. This approach eliminates the need for synchronization with external systems so you get a stable and consistent experience for your customers, reps, and supervisors. For more information, see [Route Calls with Omni-Channel Unified Routing](https://help.salesforce.com/s/articleView?id=service.voice_omni_unified_routing.htm&language=en_US). |
| External Routing | With External Routing, Omni-Channel delegates routing to a third-party provider, such as a telephony or CCaaS provider. To integrate third-party routing with Omni-Channel using Salesforce standard APIs and streaming APIs, see [External Routing for Omni-Channel](https://developer.salesforce.com/docs/atlas.en-us.omni_channel_dev.meta/omni_channel_dev/omnichannel_external_routing.htm). |
| Blended Routing | Blended Routing involves routing from both Salesforce Omni-Channel and a partner provider, such as Amazon Connect. Omni-Channel manages most channels, while the partner provider manages the rest. This strategy requires synchronizing rep statuses and capacities across both systems. Because of the dual routing engines, it’s more challenging to set up and blend channels. |

To learn about other differences among these routing strategies, see _Knowledge Article_: [Routing Guidance: Choosing the Right Strategy](https://help.salesforce.com/s/articleView?id=004867790&type=1&language=en_US).

Unless you’ve made significant investment in another routing strategy, we recommend that you use Omni-Channel Unified Routing. It provides a centralized, stable, and efficient environment for managing service channels and service rep work. You can route work to reps with specific skills, specific reps, and queues consistently across all service channels. Supervisors can monitor all service channels and listen in on conversations from Command Center for Service. Rep capacity and statuses are maintained solely in Omni-Channel, which eliminates the need for synchronization between two systems. This setup also streamlines the reporting process. Salesforce provides prepackaged rep performance and activity reports.