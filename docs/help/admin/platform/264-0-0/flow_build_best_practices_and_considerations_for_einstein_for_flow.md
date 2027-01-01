---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1be97a8e98d4d129c817b968dcd22cec9f7b798d8bf9b90c33ef5f573fe87e13
title: Best Practices for Using AI with Flows (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_build_best_practices_and_considerations_for_einstein_for_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_build_best_practices_and_considerations_for_einstein_for_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d26680e5a866715a84b75d17cb177b1e2c893a87740c2446bb9bcbc119246394
description: Get the best results when you use AI to draft, edit, and summarize flows.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Best Practices for Using AI with Flows (Beta)

Get the best results when you use AI to draft, edit, and summarize flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the Foundations or Agentforce 1 editions. To purchase, contact your Salesforce account executive.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note AI in Flow Builder is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

- Answer follow-up questions with specifics. When AI asks a question, include object names, field names, criteria, and timing. Specific answers lead to a more accurate flow.
- Review the plan before you create the flow. AI shows an implementation plan before it adds elements to the canvas. Editing the plan in the conversation is faster than fixing elements later.
- Ask for one edit at a time. When you edit a flow, describe one edit per request so you can check each result on the canvas.
- Start with a suggested action. When you open the Flow AI Agent panel in an existing flow, click **Modify this flow** or **Summarize this flow** to get started quickly.
- Check every element before you activate. Debug and test each AI-drafted flow.

## Write Clear and Detailed Instructions

To build an accurate flow, AI needs clear and detailed instructions. Describe each step, including how to start the automation, the types of records to process, and the actions to take.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note AI in Flow Builder creates autolaunched, record-triggered, schedule-triggered, and screen flows.

When you write instructions:

- Start the instructions with "Create a flow." Consider including the flow type. For example, "Create a screen flow."
- Explain when the flow starts or describe the type of flow to create. For example, "...that starts when a contact is created..." or "...that has a screen..."
- Include criteria to use to identify specific records. For example, "...accounts with an annual revenue over $500,000..."
- Describe the actions that you want the flow to take. For example, "...send an email to the case owner..."
- Use the names of objects and fields for criteria and actions. For example, "Create a flow that runs when an opportunity owner is updated..." instead of "Create a flow that runs when the employee in charge of a sale is updated."

## Check for Accuracy and Safety

AI needs a human in the loop to make sure that a flow completes the actions as intended and doesn't contain problematic wording. After AI builds the flow on the canvas:

- Check each element and confirm that it's configured properly and doesn't contain errors. For example, if the flow updates a field, make sure that the Update Records element uses the correct field name and new value.
- If your flow includes outgoing messages, such as an email, check the language in the message to make sure that it doesn't contain harmful or unprofessional wording.
- Debug and test your flow to make sure that it behaves the way you expect.

## If at First You Don't Succeed, Keep Editing

If your draft flow isn't what you hoped for, describe the edits that you want in the Flow AI Agent panel. Seeing what AI built gives you clues about how to word your next request.

#### See Also

- [Example Instructions for Drafting Flows with AI (Beta)](https://help.salesforce.com/s/articleView?id=platform.flow_build_example_einstein_for_flow_instructions.htm&release=264.0.0&type=5 "Use AI in Flow Builder to create accurate draft flows by providing clear, detailed instructions about your requirements. Base your instructions on example patterns that describe when the flow starts and what actions it should take.")
- [Draft a Flow with AI in Flow Builder (Beta)](https://help.salesforce.com/s/articleView?id=platform.flow_build_build_a_flow_with_einstein.htm&release=264.0.0&type=5 "Describe the flow that you want, and AI asks questions to fill in the gaps, shows you an implementation plan, and builds the flow on the canvas after you approve the plan.")
- [Considerations for AI-Drafted Flows and Formulas (Beta)](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_einstein_considerations.htm&release=264.0.0&type=5 "Supported functionality, usage requirements, and important limitations when using AI to draft flows and formulas.")
- [_Video_: Get to Know AI in Flow Builder](https://salesforce.vidyard.com/watch/Wfhwp7gReQTATYZwdEF8Gk)
- [_Salesforce Help_: About Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5&language=en_US)