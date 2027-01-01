---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53ca426450004af2b0de60f8cbdc3e2c21883e0cb0ebc50bd35e0b4fe4c2c3ba
title: Configure Custom Logic between Decomposition and Orchestration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_hook_custom_logic_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_hook_custom_logic_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a380ad7fb13d2a16289c746070cedd9081c51b20a92e6289d1043dad8156e56
description: To insert custom logic into the fulfillment process between the decomposition and orchestration steps, invoke the two processes separately. The standard Submit Sales Transaction invocable action runs decomposition and orchestration processes sequentially. To decouple the processes, use the individual Decompose Sales Transaction and Orchestrate Sales Transaction invocable actions. Add your custom logic and compose the fulfillment plan with the necessary, up-to-date information. Custom logic is critical if certain data needed for specific validations or data enrichment is only available after decomposition. After the custom logic executes, trigger the Orchestrate Sales Transaction invocable action through various methods, such as custom platform events, Apex triggers, or direct flow actions.
products:
  - Revenue Cloud
release: "264"
---
# Configure Custom Logic between Decomposition and Orchestration

To insert custom logic into the fulfillment process between the decomposition and orchestration steps, invoke the two processes separately. The standard Submit Sales Transaction invocable action runs decomposition and orchestration processes sequentially. To decouple the processes, use the individual Decompose Sales Transaction and Orchestrate Sales Transaction invocable actions. Add your custom logic and compose the fulfillment plan with the necessary, up-to-date information. Custom logic is critical if certain data needed for specific validations or data enrichment is only available after decomposition. After the custom logic executes, trigger the Orchestrate Sales Transaction invocable action through various methods, such as custom platform events, Apex triggers, or direct flow actions.

The configuration of the flow differs depending on whether you are processing transactions synchronously or asynchronously.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Provide the same input parameter values in both the Decompose Sales Transaction and Orchestrate Sales Transaction invocable actions. For example, if allowOverrideOfPointOfNoReturn is set to true in the Decompose Sales Transaction invocable action, it must set to true for the Orchestrate Sales Transaction invocable action too.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note The rollback behaviour when an error occurs depends on whether the flow runs synchronously or asynchronously.

- Synchronous Rollback: An error causes both decomposition and orchestration artifacts to roll back.
- Asynchronous Rollback: Successful decomposition artifacts aren't rolled back if orchestration fails, unless the error happens while composing the fulfillment plan.

- **[Configure Custom Logic in a Synchronous Flow](https://help.salesforce.com/s/articleView?id=ind.dro_synchronous_invocable_action_call.htm&release=264.0.0&type=5)**  
    When you configure the Decompose Sales Transaction and Orchestrate Sales Transaction invocable actions in a synchronous request, the flow executes the actions sequentially.
- **[Configure Custom Logic in an Asynchronous Flow](https://help.salesforce.com/s/articleView?id=ind.dro_asynchronous_invocable_action_call.htm&release=264.0.0&type=5)**  
    When you configure the Decompose Sales Transaction and Orchestrate Sales Transaction invocable actions in an asynchronous request, the decomposition process runs in the background. Pause the flow until decomposition is finished before executing the custom logic and the Orchestrate Sales Transaction invocable action.