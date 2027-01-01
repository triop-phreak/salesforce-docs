---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4fedc2d3694c8ba25eda03bda5181070e3e6c4540231489831ae821b11e3f152
title: Workflow of Call Script and Pharmacy Benefits Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_pharmacy_benefits_verification_workflow_of_benefits_and_call_script_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_workflow_of_benefits_and_call_script_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2b420bd8f615b10451e4297a99c062af1728d1a460e45ab655d3a00fd6f163b
description: Pharmacy Benefits Verification includes two flows that use Einstein Generative AI to generate a call script and a pharmacy benefits summary. Understand the process by using Flow Builder, Context Services, Prompt Template, and Embedded AI. Learn how these capabilities work together, the key steps in benefits summary and script generation, and the prerequisites before making any customizations.
products:
  - Life Sciences
release: "264"
---
# Workflow of Call Script and Pharmacy Benefits Summary

Pharmacy Benefits Verification includes two flows that use Einstein Generative AI to generate a call script and a pharmacy benefits summary. Understand the process by using Flow Builder, Context Services, Prompt Template, and Embedded AI. Learn how these capabilities work together, the key steps in benefits summary and script generation, and the prerequisites before making any customizations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud or Life Sciences Cloud, and Einstein GPT Platform and Einstein GPT Prompt Builder Add-On licenses</td></tr></tbody></table>

- **[Capabilities for Call Script and Benefits Summary Generation](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_workflow_of_benefits_and_call_script_summary.htm&release=264.0.0&type=5)**  
    Understand the capabilities that are used to generate call script and pharmacy benefits summary.
- **[Key Steps to Generate Call Script](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_workflow_of_benefits_and_call_script_summary.htm&release=264.0.0&type=5)**  
    Explore how the different components fit together to generate the call script. Use Einstein Embedded AI to trigger a Salesforce flow that uses invocable action to map data into a suitable format. Use Context Service to hydrate the data related to call script, and pass the information into process automation tools. Create a prompt template to include specific instructions for generating a call script.
- **[Key Steps to Generate Pharmacy Benefits Summary](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_workflow_of_benefits_and_call_script_summary.htm&release=264.0.0&type=5)**  
    Explore how the different components fit together to generate the benefits summary. Use Einstein Embedded AI to trigger a Salesforce flow that uses invocable action to map data into a suitable format. Use Context Service to hydrate the data related to pharmacy benefits summary, and pass the information into process automation tools. Create a prompt template to include specific instructions for generating a summary.

## Capabilities for Call Script and Benefits Summary Generation

Understand the capabilities that are used to generate call script and pharmacy benefits summary.

- Einstein Embedded AI: Einstein Embedded AI integrates intelligent features directly into Salesforce workflows, providing predictive analytics, automated insights, and personalized recommendations to enhance decision-making and efficiency for all users.
- Flow Builder: Flow Builder is a declarative tool for building complex workflows. Elements in a flow can run various actions, such as aggregate data, create or update records, and assign values to resources. See [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US).
- Invocable Actions: Use Invocable Actions to create reusable actions or methods that can be invoked from process builders, flows, or even external applications via REST API calls.
- Context Service: Use Context Service to retrieve and consume information in tools such as Flows. Context Service comprises context definitions, which are a structured set of data required to execute a process. Pharmacy Benefits Verification has predefined context definitions called `PharmacyBenefitsSummary`and `CallScriptForPharmacyBenefits` that are used in benefits summary and call script generation. See [Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service.htm&type=5&language=en_US).
- Einstein Generative AI: Einstein Generative AI uses advanced models to generate human-like text and content, enabling dynamic content creation, automated responses, and improved customer interactions within Salesforce.
- Prompt Template: Prompt Template is a reusable prompt that includes placeholders for specific details about the context in which it’s being used. After you fill the placeholders with relevant data, you can use this prompt template to connect with Large Language Models (LLM) to perform specific tasks such as creating a summary or sending an email. See [Create a Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_build_template.htm&type=5&language=en_US)

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_warning.png)

Warning This tool uses generative AI, which can produce inaccurate or harmful responses. Before using, review the output for accuracy and safety. You assume responsibility for how the outcomes of Einstein are applied to your organization.

## Key Steps to Generate Call Script

Explore how the different components fit together to generate the call script. Use Einstein Embedded AI to trigger a Salesforce flow that uses invocable action to map data into a suitable format. Use Context Service to hydrate the data related to call script, and pass the information into process automation tools. Create a prompt template to include specific instructions for generating a call script.

Review the key steps in the call script generation process built by using the predefined context definitions, invocable actions, and a screen flow.

1. After initiating the benefits verification request, reps can generate the call script with just a click of a button.
2. On any care program enrollee record page, under Pharmacy Benefits Verification tab, click the **Generate Call Script** to launch a `Generate Call Script` screen flow.
3. To retrieve all the information related to a call script, the flow invokes the `Ls Commercial Context Data Provider`Invocable action, which uses data from the `CallScriptForPharmacyBenefits` context definition. The benefits data that the context service returns is used in subsequent steps.
4. The flow then invokes another invocable action, called `Serialize Apex Records To Stringified JSON` to serialize records returned by apex class into Stringified JSON.
5. At the end, the flow invokes another invocable action, `careProgramCallScriptGeneration` that calls `Summarize Call Script` prompt template. The output from the prompt template is further passed to a Large Language Model (LLM), generates the required text. The final text returned by LLM is shown to users on the screen flow as a call script.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Info: By default, the Summarize Call Script prompt template uses OpenAI GPT 4 Turbo model. You can’t edit or remove the Summarize Call Script prompt template. To make changes to the template, open the Summarize Call Script prompt template from Setup, and create a copy by clicking **Save as**.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_warning.png)

Warning This tool uses generative AI, which can produce inaccurate or harmful responses. Before using, review the output for accuracy and safety. You assume responsibility for how the outcomes of Einstein are applied to your organization.

#### See Also

- [_Salesforce Help_: Standard Prompt Templates](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_standard_prompt_templates.htm&type=5&language=en_US)
- [_Salesforce Help_: Changing LLM Configurations](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_changing_llm_configurations.htm&type=5&language=en_US)

## Key Steps to Generate Pharmacy Benefits Summary

Explore how the different components fit together to generate the benefits summary. Use Einstein Embedded AI to trigger a Salesforce flow that uses invocable action to map data into a suitable format. Use Context Service to hydrate the data related to pharmacy benefits summary, and pass the information into process automation tools. Create a prompt template to include specific instructions for generating a summary.

Review the key steps in the benefits summary generation process built by using the predefined context definitions, invocable actions, and a screen flow.

1. After initiating the benefits verification request, reps can generate the pharmacy benefits summary with just a click of a button.
2. On any care program enrollee record page, under Pharmacy Benefits Verification tab, click the **Generate Summary** button to launch a `Generate Benefits Summary` screen flow.
3. To retrieve all the information related to a benefits summary, the flow invokes the `Ls Commercial Context Data Provider`Invocable action which takes data from `PharmacyBenefitsSummary` context definition. The benefits data that the context service returns is used in subsequent steps.
4. The flow then invokes another invocable action, called `Serialize Apex Records To Stringified JSON`, to serialize records returned by apex class into Stringified JSON.
5. The flow then invokes another invocable action, called `careProgramBenefitsSummary` that calls the `Summarize Patient Pharmacy Benefits` prompt template. The output from the prompt template is further passed to a Large Language Model (LLM), which generates the required text. The final text that the LLM returns appears on the screen flow as a patient pharmacy benefits summary.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Info: By default, the Summarize Patient Pharmacy Benefits prompt template uses OpenAI GPT 4 Turbo model. You can’t edit or remove the Summarize Patient Pharmacy Benefits prompt template. To make changes to the template, open the Summarize Patient Pharmacy Benefits prompt template from Setup, and create a copy by clicking **Save as**.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_warning.png)

Warning This tool uses generative AI, which can produce inaccurate or harmful responses. Before using, review the output for accuracy and safety. You assume responsibility for how the outcomes of Einstein are applied to your organization.

#### See Also

- [_Salesforce Help_: Standard Prompt Templates](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_standard_prompt_templates.htm&type=5&language=en_US)
- [_Salesforce Help_: Changing LLM Configurations](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_changing_llm_configurations.htm&type=5&language=en_US)