---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 706fc5b039e060e160ae24d4f3472aaae1d9668bfbff5eeaa9872eba8c75a47c
title: Configure Custom Logic in an Asynchronous Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_asynchronous_invocable_action_call.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_asynchronous_invocable_action_call.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a60915dbbfae27659c6ec33c8c074c4959a1ad55ba0b6b8a7fac97ae733176d
description: When you configure the Decompose Sales Transaction and Orchestrate Sales Transaction invocable actions in an asynchronous request, the decomposition process runs in the background. Pause the flow until decomposition is finished before executing the custom logic and the Orchestrate Sales Transaction invocable action.
products:
  - Revenue Cloud
release: "264"
---
# Configure Custom Logic in an Asynchronous Flow

When you configure the Decompose Sales Transaction and Orchestrate Sales Transaction invocable actions in an asynchronous request, the decomposition process runs in the background. Pause the flow until decomposition is finished before executing the custom logic and the Orchestrate Sales Transaction invocable action.

![A sample of an asynchronous flow with custom logic between decomposition and orchestration steps](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/dro/dro_hook_custom_logic.png)

1. Create a Autolaunched Flow (No Trigger).
2. Add the Decompose Sales Transaction invocable action to the flow.
3. Set intakeRequestType to `Asynchronous`.
4. Choose one of the following methods to process the Sales Transaction Decomposition Event platform event:
    
    1. To pause until the event occurs, add a Wait for Conditions element within the decomposition flow path.
    2. To launch when the event is published, add a platform event-triggered flow.
    
    For high-volume, concurrent scenarios, use an after-insert Apex trigger, and separate the custom logic and Orchestrate Sales Transaction invocable action into its own flow
5. Add your custom logic in the flow path that runs after a successful Sales Transaction Decomposition Event result.
6. Add the Orchestrate Sales Transaction invocable action to the flow.
7. Set intakeRequestType to `Asynchronous`.
8. Save and activate the flow.

#### See Also

- [Developer Documentation: Dynamic Revenue Orchestrator Standard Invocable Actions](https://developer.salesforce.com/docs/atlas.en-us.260.0.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/dynamic_revenue_orchestrator_invocable_actions_parent.htm)