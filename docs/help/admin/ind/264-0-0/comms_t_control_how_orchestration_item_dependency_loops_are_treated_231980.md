---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a074af208bc7f4116e50543b0dd809ceea8417f8709694518adc560537172dc
title: Control How Orchestration Item Dependency Loops Are Treated
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_control_how_orchestration_item_dependency_loops_are_treated_231980.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_control_how_orchestration_item_dependency_loops_are_treated_231980.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc65d46b13ea87477af0e61298bc179856fd1293a3e405581995e9342c20ffc7
description: A loop is when two or more orchestration items are defined to depend on each other. You can change whether loops are allowed by editing the OrchestrationDepDefCycleCheckMode custom setting.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Control How Orchestration Item Dependency Loops Are Treated

A loop is when two or more orchestration items are defined to depend on each other. You can change whether loops are allowed by editing the **OrchestrationDepDefCycleCheckMode** custom setting.

**The default setup:** When you save an orchestration item, Order Management checks the items that it depends on, along with all the items that all those items depend on, and so on. If Order Management finds an item that depends on the one that you want to save, then you aren't allowed to save. For more information about orchestration item dependencies, see [Orchestration Item Dependencies](https://help.salesforce.com/s/articleView?id=ind.comms_t_orchestration_item_dependencies_231926.htm&release=264.0.0&type=5 "Orchestration dependency definitions specify the dependencies among orchestration items, either within a single plan or between orchestration items from different orchestration plans.")

To control how dependency loops are treated, follow these steps:

1. In the **Quick Find** field, type Custom Settings , then click **Custom Settings**.
2. In the **Custom Settings** page, find **XOMSetup** and click the **Manage** link next to it. If you don't see XOMSetup, then click the **X** from among the letters at the top of the screen to filter out most of the options.
    
    ![The Custom Settings screen, with arrows pointing to the X navigation aid and the XOMSetup list item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/ompl_xom_setup.png)
3. Click the **Edit** button next to `OrchestrationDepDefCycleCheckMode`.
4. On the XOMSetup Edit page, enter one of the following words in the **Value** field and then click **Save**:
    
    - **Block**: This is the default. The system doesn’t allow loops.
    - **Log**: The system logs an error, but allows the loop to be saved.
    - **Disabled**: The system ignores loops completely, and allows them to be saved.

The new setting is saved and you’re now able to save looped dependencies.