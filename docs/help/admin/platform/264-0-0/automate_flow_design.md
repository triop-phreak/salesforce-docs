---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 558ea41fdd813e86153b9a7717d2750ea1a272bc30cd6b74f51d65682216e9ce
title: Designing Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_design.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_design.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7edb62ebd9b6cc62893b6f35d37cd55930b0900c79cc13e63871c85275e49d6
description: After you know the business problem you’re trying to solve with task automation, have identified the functional requirements for the flow, and have a distribution plan, it’s time to design the solution so it can be built using Flow Builder.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Designing Flows

After you know the business problem you’re trying to solve with task automation, have identified the functional requirements for the flow, and have a distribution plan, it’s time to design the solution so it can be built using Flow Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d76715e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76715e62 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76715e62 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

## Where to Start

Use this roadmap to move through the key design concepts in sequence. Each topic builds on the one before it.

 
| stage | What You Learn |
| --- | --- |
| 1\. [Building Blocks of Flows](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_building_blocks.htm&language=en_US) | Understand the three core components every flow is made of: elements (the actions a flow runs), connectors (the paths a flow can take), and resources (the values a flow references). This is the foundation for everything that follows. |
| 2\. [Flow Types](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_type.htm&language=en_US) | Choose the right flow type for your use case. A flow's type controls which elements and resources are available and how the flow is distributed—for example, screen flows collect user input, while autolaunched flows run silently in the background. |
| 3\. [Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_trigger.htm&language=en_US) | Decide what starts your flow. Triggers include record changes, time schedules, external system events, Data Cloud data changes, automation events, and audience or segment membership. This topic maps each trigger type to its corresponding concept topic so you can go deeper on the ones that apply. |
| 4\. [Template-Triggered Prompt Flows](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_trigger_prompt_template_capability.htm&language=en_US) | Use a specialized flow type to supply dynamic data to Prompt Builder prompt templates. The flow runs when a prompt template is resolved and injects generated content—such as a list of nearby events—into the template's output. |
| 5\. [Designing an External System Integration](https://help.salesforce.com/s/articleView?id=platform.automate_flow_concepts_design_external_system_change_triggered_flows.htm&language=en_US) | Connect your flow to systems outside Salesforce without code. Choose from MuleSoft for Flow: Integration connectors, the HTTP Callout action for direct API calls, MuleSoft RPA for legacy desktop systems, or MuleSoft for Flow: IDP to extract data from PDFs and other documents. |

## IN THIS SECTION

- **[Building Blocks of Flows](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_building_blocks.htm&release=264.0.0&type=5)**  
    Flows are built from three core components: elements, connectors, and resources. Elements represent actions that flows run, such as reading or writing Salesforce data. Connectors define the paths that flows can take at run time. Resources represent values that you can reference throughout a flow.
- **[Flow Types](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_type.htm&release=264.0.0&type=5)**  
    A flow's type determines which elements and resources you can add and how you can distribute the flow. For example, embed a screen flow on a page to gather information from visitors. Alternatively, distribute an autolaunched flow with a custom button that users select to run the flow in the background. Similarly, you can add a Custom Error element only in a record-triggered flow, whereas you can add a Choice resource type only in a screen flow.
- **[Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_trigger.htm&release=264.0.0&type=5)**  
    In the Start element of a triggered flow, you can specify what starts a flow. For example, the flow trigger can be a schedule or the new and changed records of a specified object. Without a trigger, you need to set up other things to launch the flow, such as custom buttons, processes, Apex classes, or even Einstein Bots.
- **[Template-Triggered Prompt Flows](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_trigger_prompt_template_capability.htm&release=264.0.0&type=5)**  
    Provide data to prompt templates in Prompt Builder with template-triggered prompt flows.
- **[Designing an External System Integration](https://help.salesforce.com/s/articleView?id=platform.automate_flow_concepts_design_external_system_change_triggered_flows.htm&release=264.0.0&type=5)**  
    To connect any flow to an external system without coding, use MuleSoft for Flow: Integration connectors in the flow. When no connector exists, you can use the HTTP Callout action to make direct API calls to external systems without coding. Run your flow when external system changes occur by selecting the External System Change-Triggered flow type. For legacy systems without APIs, you can use MuleSoft RPA processes published on Anypoint Platform as external services in your flow. For documents and unstructured data, use MuleSoft for Flow: IDP to extract information from PDFs, images, and forms.

#### See Also

- [_Trailhead_: Flow Basics](https://trailhead.salesforce.com/content/learn/modules/flow-basics)
- [_Trailhead_: Build a Simple Flow](https://trailhead.salesforce.com/content/learn/modules/build-a-simple-flow)