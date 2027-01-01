---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 388b1ced0e0c88bca92bea6d9043471ca1ac50d71f0614a5f4f4fc20c9ce4f2f
title: Workflow of Program and Patient Outcome Summary Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_patient_program_outcome_management_program_outcome_summary_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_patient_program_outcome_management_program_outcome_summary_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8d2dd98f0d74709479a94dd85379bb15694b2119906124a75ba706ef1ab15c9
description: Patient Program Outcome Management has two flows that use Einstein’s generative AI to generate the program and patient outcome summary. Generate program and patient outcome summary by using Flow Builder, Context Services, Prompt Template, and Embedded AI. Explore how these capabilities work together, the key steps in summary generation, and the prerequisites before making any customizations.
products:
  - Life Sciences
release: "264"
---
# Workflow of Program and Patient Outcome Summary Generation

Patient Program Outcome Management has two flows that use Einstein’s generative AI to generate the program and patient outcome summary. Generate program and patient outcome summary by using Flow Builder, Context Services, Prompt Template, and Embedded AI. Explore how these capabilities work together, the key steps in summary generation, and the prerequisites before making any customizations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud or Life Sciences Cloud, and Einstein GPT Platform and Einstein GPT Prompt Builder Add-On licenses</td></tr></tbody></table>

- **[Capabilities for Summary Generation](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_patient_program_outcome_management_program_outcome_summary_workflow.htm&release=264.0.0&type=5)**  
    Explore the capabilities that are used to generate program and patient outcome summary.
- **[Key Steps to Generate Program Outcome Summary](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_patient_program_outcome_management_program_outcome_summary_workflow.htm&release=264.0.0&type=5)**  
    Use Einstein Embedded AI to trigger a Salesforce flow that uses invocable action to map data into a suitable format. Use Context Service to hydrate the data related to program outcome summary, and pass the information into process automation tools. Create a prompt template to include the specific instructions to be used for generating a summary.
- **[Key Steps to Generate Patient Outcome Summary](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_patient_program_outcome_management_program_outcome_summary_workflow.htm&release=264.0.0&type=5)**  
    Use Einstein Embedded AI to trigger a Salesforce flow that uses invocable action to map data into a suitable format. Use Context Service to hydrate the data related to patient outcome summary, and pass the information on to process automation tools. Create a prompt template to include specific instructions to be used for generating a summary.

## Capabilities for Summary Generation

Explore the capabilities that are used to generate program and patient outcome summary.

- Einstein Embedded AI: Einstein Embedded AI integrates intelligent features directly into Salesforce workflows, providing predictive analytics, automated insights, and personalized recommendations to enhance decision-making and efficiency for all users.
- Flow Builder: Flow Builder is a declarative tool for building complex workflows. Elements in a flow can run various actions, such as aggregate data, create or update records, and assign values to resources. See [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US).
- Invocable Actions: Use invocable actions to create reusable actions or methods that can be invoked from process builders, flows, or even external applications via REST API calls.
- Context Service: Context Service enables easy retrieval and consumption of information in tools such as Flows. It comprises context definitions, which is a structured set of data required to run a process. Patient Program Outcome Management has predefined context definitions called CareProgramOutcomeSummary and PatientOutcomeSummary that are used in program and patient outcome summary generation. See [Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service.htm&type=5&language=en_US).
- Einstein generative AI: Einstein generative AI uses advanced models to generate human-like text and content, enabling dynamic content creation, automated responses, and improved customer interactions within Salesforce.
- Prompt Template: Prompt Template is a reusable prompt that includes placeholders for specific details about the context in which the template is being used. After the placeholders are filled with relevant data, you can use this prompt template to connect with Large Language Models (LLM) to perform specific tasks such as creating a summary and sending an email. See [Create a Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_build_template.htm&type=5&language=en_US).

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_warning.png)

Warning This tool uses generative AI, which can produce inaccurate or harmful responses. Before using, review the output for accuracy and safety. You assume responsibility for how the outcomes of Einstein are applied to your organization.

## Key Steps to Generate Program Outcome Summary

Use Einstein Embedded AI to trigger a Salesforce flow that uses invocable action to map data into a suitable format. Use Context Service to hydrate the data related to program outcome summary, and pass the information into process automation tools. Create a prompt template to include the specific instructions to be used for generating a summary.

Review the key steps in the program outcome summary generation process by using the predefined context definitions, invocable actions, and a screen flow.

1. After the indicator results are calculated, admins can generate a program outcome summary.
2. On any care program record page, the **Generate Program Summary** button launches the Generate Care Program Summary screen flow.
3. To retrieve all information related to a program outcome summary, the flow invokes the Ls Commercial Context Data Provider invocable action which takes data from the CareProgramOutcomeSummary context definition. The outcome data returned by the context service is used in the succeeding steps.
4. After further calculations, the flow invokes the Serialize Apex Records To Stringified JSON invocable action to serialize the records returned by apex class into Stringified JSON.
5. At the end, the flow invokes the programOutcomeSummary invocable action that calls the Summarize Patient Support Program Outcomes prompt template. The output from the Summarize Patient Support Program Outcomes prompt template is passed to Large Language Models (LLM) which in turn generates the required text. The final text returned by LLM is shown to users as the program outcome summary.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Info: By default, the Summarize Patient Support Program Outcomes prompt template uses the OpenAI GPT 4 Turbo model. You can’t edit or remove the Summarize Patient Support Program Outcomes prompt template. To make changes to the template, open the Summarize Patient Support Program Outcomes prompt template from Setup, and create a copy by clicking **Save as**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)
    
    Important Info: The Summarize Patient Support Program Outcomes prompt template generates the program outcome summary where outcome is associated with Indicator Assignment. To generate the summary where the care program is associated with Indicator Assignment, you must customize the prompt template according to your business needs.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_warning.png)

Warning This tool uses generative AI, which can produce inaccurate or harmful responses. Before using, review the output for accuracy and safety. You assume responsibility for how the outcomes of Einstein are applied to your organization.

#### See Also

- [_Salesforce Help_: Standard Prompt Templates](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_standard_prompt_templates.htm&type=5&language=en_US)
- [_Salesforce Help_: Changing LLM Configurations](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_changing_llm_configurations.htm&type=5&language=en_US)

## Key Steps to Generate Patient Outcome Summary

Use Einstein Embedded AI to trigger a Salesforce flow that uses invocable action to map data into a suitable format. Use Context Service to hydrate the data related to patient outcome summary, and pass the information on to process automation tools. Create a prompt template to include specific instructions to be used for generating a summary.

Here are the key steps in the patient summary generation process by using the predefined context definitions, invocable actions, and a screen flow.

1. After the indicator results are calculated, patient services reps can generate a patient outcome summary.
2. On any care program enrollee record page, the Generate Patient Summary button launches the Generate Patient Summary screen flow.
3. To retrieve all information related to a patient outcome summary, the flow invokes the Ls Commercial Context Data Provider invocable action which takes data from the PatientOutcomeSummary context definition. The outcome data returned by the context service is used in the succeeding steps.
4. After further calculations, the flow invokes the Serialize Apex Records To Stringified JSON invocable action to serialize the records returned by apex class into Stringified JSON.
5. At the end, the flow invokes the patientOutcomeSummary invocable action that calls the Summarize Patient Outcomes prompt template. The output from the Summarize Patient Outcomes prompt template is passed to Large Language Models (LLM) which in turn generates the required text. The final text returned by LLM is shown to users as a patient outcome summary.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Info: By default, the Summarize Patient Outcomes prompt template uses the OpenAI GPT 4 Turbo model. You can’t edit or remove the Summarize Patient Outcomes prompt template. To make changes to the template, open the Summarize Patient Outcomes prompt template from Setup, and create a copy by clicking **Save as**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)
    
    Important Info: The Summarize Patient Outcomes prompt template generates the patient outcome summary where outcome is associated with Indicator Assignment. To generate the summary where the care program is associated with Indicator Assignment, customize the prompt template to meet your business needs.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_warning.png)

Warning This tool uses generative AI, which can produce inaccurate or harmful responses. Before using, review the output for accuracy and safety. You assume responsibility for how the outcomes of Einstein are applied to your organization.

#### See Also

- [_Salesforce Help_: Standard Prompt Templates](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_standard_prompt_templates.htm&type=5&language=en_US)
- [_Salesforce Help_: Changing LLM Configurations](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_changing_llm_configurations.htm&type=5&language=en_US)