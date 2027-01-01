---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83b55c72104b627961b4343a71b714adb9f8168f7c6e44127a0ec10e40e3dd60
title: Configuration Options to Decouple Decomposition and Orchestration Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_order_management_process_separation_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_process_separation_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: afaab58e6794869eca0c177ce92e8213736235b5014e561002d024758738b7af
description: Use the ODIN API to separate decomposition from orchestration plan composition. Additionally, control the execution mode of your order to be synchronous or asynchronous, overriding global system settings.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configuration Options to Decouple Decomposition and Orchestration Processes

Use the ODIN API to separate decomposition from orchestration plan composition. Additionally, control the execution mode of your order to be synchronous or asynchronous, overriding global system settings.

Use the submitOrder and composePlan methods in the ODIN interface to invoke the decomposition and orchestration plan composition processes separately. Set the execution mode using the submitMode parameter and set the process to invoke using the decomposeOnly and queuePlanComposition flags.

    
| ODIN Method | Decoupling Option | Submit Mode Option | Behaviour | Order Status Transition |
| --- | --- | --- | --- | --- |
| submitOrder | decomposeOnly | Synchronous | Synchronous Decomposition: Decomposes the order immediately in the current transaction and stops. No plan is created. | SUBMITTED → DECOMPOSED |
| submitOrder | decomposeOnly | Queueing | Asynchronous Decomposition: Queues the decomposition as an asynchronous job. Once the job finishes, the order stops at DECOMPOSED status. | SUBMITTED → DECOMPOSED |
| submitOrder | queuePlanComposition | Queueing | Split Asynchronous Processing: Decomposes the order, then automatically queues a separate asynchronous job to compose the plan. | SUBMITTED → DECOMPOSED → SUBMITTEDFORFULFILMENT → IN\_PROGRESS |
| submitOrder | queuePlanComposition | Synchronous | Synchronous Decomposition and Asynchronous Plan Composition: Decomposes the order, then automatically queues a separate asynchronous job to compose/update the plan. | SUBMITTED → DECOMPOSED → IN\_PROGRESS |
| composePlan | N/A | Synchronous | Synchronous Plan Composition: Triggers immediate plan composition for an order that is already in DECOMPOSED status. | DECOMPOSED → IN\_PROGRESS |
| composePlan | N/A | Queueing | Asynchronous Plan Composition: Queues a job to compose the plan for an order that is already in DECOMPOSED status. | DECOMPOSED → SUBMITTEDFORFULFILMENT → IN\_PROGRESS |