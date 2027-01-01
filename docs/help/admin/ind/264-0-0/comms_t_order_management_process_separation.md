---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 510f6a0d402a565b55db84144c7f61e7698acb3c0a0314742eb5efa54565d9f1
title: Decouple Decomposition and Orchestration Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_order_management_process_separation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_process_separation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0daab0249f1683dfa974b8224f23b20d216f20fb424ce2f57d3b67f4de10f16e
description: Execute decomposition and orchestration plan composition separately and asynchronously to handle high-volume and complex order processing. This separation reduces the risk of hitting governor limits and enables flexible workflows, such as reviewing decomposition results before triggering plan generation. This capability is extended to supplemental orders starting in the Spring ’26 release.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Decouple Decomposition and Orchestration Processes

Execute decomposition and orchestration plan composition separately and asynchronously to handle high-volume and complex order processing. This separation reduces the risk of hitting governor limits and enables flexible workflows, such as reviewing decomposition results before triggering plan generation. This capability is extended to supplemental orders starting in the Spring ’26 release.

- **[Configuration Options to Decouple Decomposition and Orchestration Processes](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_process_separation_config.htm&release=264.0.0&type=5)**  
    Use the ODIN API to separate decomposition from orchestration plan composition. Additionally, control the execution mode of your order to be synchronous or asynchronous, overriding global system settings.
- **[Considerations to Decouple Decomposition and Orchestration Processes](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_process_separation_considerations.htm&release=264.0.0&type=5)**  
    Note the following considerations while designing flows to decouple decomposition and orchestration processes.
- **[Example Implementation of Decoupled Decomposition and Orchestration Processes](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_process_separation_examples.htm&release=264.0.0&type=5)**  
    Examples showing submitting orders for decomposition and orchestration separately.