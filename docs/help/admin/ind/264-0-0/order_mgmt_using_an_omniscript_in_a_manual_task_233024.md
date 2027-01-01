---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 421c31cea3b22610db3e01b3fdcaaa2eed36b6ad490ca54b9a0c0c569d5d934f
title: Using an OmniScript in a Manual Task
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_mgmt_using_an_omniscript_in_a_manual_task_233024.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_mgmt_using_an_omniscript_in_a_manual_task_233024.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2707bc3f9b77650fa95961036723d22cf19779553bcfc62c95a224803fcaa7a8
description: Fulfillment Designers can create OmniScripts to provide guided interfaces for users that manage manual tasks in the fulfillment flow.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Using an OmniScript in a Manual Task

Fulfillment Designers can create OmniScripts to provide guided interfaces for users that manage manual tasks in the fulfillment flow.

A task can be placed in a manual queue where it can be picked up by a user for an approval or manual enrichment of order data. For example, you can run a ​credit check​ OmniScript from a manual task to perform a credit check. Or, have another manual task for assigning a port, from which you can run an ​assign port​​ OmniScript.

You can use a unique OmniScript for every manual task orchestration item definition.

To use an OmniScript in a manual task:

1. Create the OmniScript. See [Creating the OmniScript](https://help.salesforce.com/s/articleview?id=xcloud.os_creating_the_omniscript.htm&type=5).
2. Obtain the OmniScript URL. See [Obtaining an OmniScript URL](https://help.salesforce.com/s/articleView?id=ind.comms_t_obtaining_an_omniscript_url_233123.htm&release=264.0.0&type=5 "After you have created and activated an OmniScript, you must obtain the OmniScript launch URL to invoke the OmniScript in a manual task.").
3. Creating a manual task and include the OmniScript URL. See [Creating a Manual Task that Uses an OmniScript](https://help.salesforce.com/s/articleView?id=ind.comms_t_creating_a_manual_task_that_uses_an_omniscript_233087.htm&release=264.0.0&type=5 "A manual task can launch an OmniScript via an OmniScript URL.").
    
    Once you submit an order and the manual task is in the "Ready" state, it appears in the manual task queue.
4. Launch the OmniScript. See [Launch an OmniScript from a Manual Task](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_launch_an_omniscript_from_a_manual_task_233054.htm&release=264.0.0&type=5 "Launch an OmniScript from a manual task in the manual queue, orchestration plan view, or from the orchestration item.").

- **[Obtaining an OmniScript URL](https://help.salesforce.com/s/articleView?id=ind.comms_t_obtaining_an_omniscript_url_233123.htm&release=264.0.0&type=5)**  
    After you have created and activated an OmniScript, you must obtain the OmniScript launch URL to invoke the OmniScript in a manual task.
- **[Creating a Manual Task that Uses an OmniScript](https://help.salesforce.com/s/articleView?id=ind.comms_t_creating_a_manual_task_that_uses_an_omniscript_233087.htm&release=264.0.0&type=5)**  
    A manual task can launch an OmniScript via an OmniScript URL.
- **[Launch an OmniScript from a Manual Task](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_launch_an_omniscript_from_a_manual_task_233054.htm&release=264.0.0&type=5)**  
    Launch an OmniScript from a manual task in the manual queue, orchestration plan view, or from the orchestration item.
- **[Launch an OmniScript from the Manual Queue](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_launch_an_omniscript_from_the_manual_queue.htm&release=264.0.0&type=5)**  
    In a manual queue, "Run" or "Pick up" the manual task to launch its associated OmniScript.
- **[Launch an OmniScript from the Orchestration Plan View](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_launch_an_omniscript_from_the_orchestration_plan_view.htm&release=264.0.0&type=5)**  
    In the Orchestration Plan View, use the orchestration item menu to "Launch OmniScript".
- **[Launch an OmniScript from the Orchestration Item](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_launch_an_omniscript_from_the_orchestration_item.htm&release=264.0.0&type=5)**  
    If you're in the Orchestration Item page, you can quickly launch the OmniScript from the **Execute** button.