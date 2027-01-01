---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd85bc8eb0da67ec7e218e9298aa5f58e777c3a0ce3d5706c4a1fe4c32b85723
title: Interface and Implementation Workflows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_interface_and_implementation_workflows_651902.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_interface_and_implementation_workflows_651902.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c1ce23a5914ea63e802894a6660d4f0031e6e99ebb4fb1f373835e0e7651bb8
description: Each Vlocity process has several components, including a trigger event, interface, implementation, flow, filter, and action.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Interface and Implementation Workflows

Each Vlocity process has several components, including a trigger event, interface, implementation, flow, filter, and action.

- Trigger event: Initiates an interaction with the Vlocity Component Object Model (COM) functional stack. A trigger event can be external or internal. It can trigger a Vlocity interface or implementation or it can trigger a COM class directly. Trigger events include:
    
    - Vlocity CPQ user interface widgets
    - Vlocity OmniScript
    - Vlocity mobile applications
    - Vlocity community
    - Customer self-service website
    - Partner website
    - Custom mobile application
- Interface: A trigger event runs an interface, which then calls the active interface implementation.
- Implementation: There may be multiple implementations for one interface, but only one implementation can be active. VlocityOpenInterface is the only interface that allows multiple active implementations.
- Flow: An interface implementation initiates a workflow (or "flow"). The flow defines a sequence of events, including rules, process logic, and custom processing options. Flows are based on Salesforce flow tooling. Vlocity extends flows to support the flow of objects, such as Orders, Price Books, and Quotes, providing eligibility, compatibility, and pricing. Flows also support branching, embedding, and flow actions. Flows are reusable.
- Flow rule: You can create and implement rules for availability, eligibility, compatibility, and pricing. Build rules using natural language that indicates what the rule does.
- Entity filter: Rules use entity filters to determine which items in the order are subject to the rule action. Rules can include one or many filters, depending on the business logic the rule implements. Entity filters are reusable. For example, as part of a promotion, you might create a filter to identify premises where the service activation date is 45 days or less. Once created, that filter is available for use in any rule that needs to use it.
- Conditional action: Rule actions define the changes that a rule makes on qualified objects. A rule action can be an offering procedure, a product relationship, a calculation procedure, or another procedure, such as a call to Apex code. Different rule types use different rule actions. .

**Basic Process Flow**

![Basic Process Flow diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/diagram_trigger_basicprocessflow.png)

Processes can be even more complex, using multiple Rules and Entity Filters, and triggering calculations. In the figure below, the Vlocity process includes the following:

1. The trigger event calls the pricing interface.
2. The pricing interface calls the pricing implementation.
3. The pricing implementation calls the pricing flow.
4. The pricing flow includes a rule.
5. The rule applies an entity filter and causes the rule action.
6. The rule action applies another entity filter, calls a calculation procedure, and applies a pricing matrix.

**Example Pricing Process Flow**

![Example Pricing Process Flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/diagram_pricingprocessflowexample.png)