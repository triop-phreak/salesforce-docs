---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 455df7298ce1f1bb6c4a9ca822f0dc3b3e114c5e788c9925a9b1c06c105c9605
title: Draft, Edit, and Summarize Flows with AI in Flow Builder (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_build_let_einstein_help_you_build_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_build_let_einstein_help_you_build_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 263785534fd29fb9df5fcf0dab5a67bcce199b5a2553a23ba960ae122b4e9a2d
description: Describe what you want to automate, and AI works with you in a conversation to plan and draft a flow, edit an existing flow, or summarize a flow or element.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Draft, Edit, and Summarize Flows with AI in Flow Builder (Beta)

Describe what you want to automate, and AI works with you in a conversation to plan and draft a flow, edit an existing flow, or summarize a flow or element.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the Foundations or Agentforce 1 editions. To purchase, contact your Salesforce account executive.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note AI in Flow Builder is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

AI works in the Flow AI Agent panel in Flow Builder. When your request is missing details, AI asks follow-up questions, one at a time, before it builds or edits anything. After you submit a prompt, a stop button appears until AI responds. To interrupt AI, click the stop button.

To use AI in Flow Builder, turn on [Einstein generative AI](https://help.salesforce.com/s/articleView?language=en_US&id=ai.generative_ai_enable.htm&type=5) and the Headless 360 MCP Server (Beta) in Setup.

To open the Flow AI Agent panel in Flow Builder, click **Ask** in the Flow Builder button bar.

- **[Best Practices for Using AI with Flows (Beta)](https://help.salesforce.com/s/articleView?id=platform.flow_build_best_practices_and_considerations_for_einstein_for_flow.htm&release=264.0.0&type=5)**  
    Get the best results when you use AI to draft, edit, and summarize flows.
- **[Example Instructions for Drafting Flows with AI (Beta)](https://help.salesforce.com/s/articleView?id=platform.flow_build_example_einstein_for_flow_instructions.htm&release=264.0.0&type=5)**  
    Use AI in Flow Builder to create accurate draft flows by providing clear, detailed instructions about your requirements. Base your instructions on example patterns that describe when the flow starts and what actions it should take.
- **[Draft a Flow with AI in Flow Builder (Beta)](https://help.salesforce.com/s/articleView?id=platform.flow_build_build_a_flow_with_einstein.htm&release=264.0.0&type=5)**  
    Describe the flow that you want, and AI asks questions to fill in the gaps, shows you an implementation plan, and builds the flow on the canvas after you approve the plan.
- **[Summarize Flows and Flow Elements with AI (Beta)](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_summarize_flows_with_einstein.htm&release=264.0.0&type=5)**  
    Use AI to summarize an entire flow or a single element in plain language. Make a summary shorter, or add a flow summary to the flow description so anyone can understand how the flow works.
- **[Edit a Flow with AI (Beta)](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_evolve_flow_with_einstein.htm&release=264.0.0&type=5)**  
    Edit your existing flows in the Flow AI Agent panel by describing the edits in natural language. You can add elements, update properties and conditions, and remove outdated components.
- **[Considerations for AI-Drafted Flows and Formulas (Beta)](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_einstein_considerations.htm&release=264.0.0&type=5)**  
    Supported functionality, usage requirements, and important limitations when using AI to draft flows and formulas.
- **[Global Model Data Opt-In and Opt-Out for Flows Created by AI (Beta)](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_einstein_global_model_data_opt_in.htm&release=264.0.0&type=5)**  
    AI is built on data. The more data AI has, the more powerful the resulting predictions. Most companies don't have enough data to build their own models. To give you more meaningful generative AI, Salesforce builds global generative models that generate and edit flows and answer flow-related questions. To protect your customer data, your account is opted out of the global models by default.

#### See Also

- [_Video_: Get to Know AI in Flow Builder](https://salesforce.vidyard.com/watch/Wfhwp7gReQTATYZwdEF8Gk)
- [_Salesforce Help_: About Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5&language=en_US)