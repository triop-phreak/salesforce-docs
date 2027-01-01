---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c2de150d18254c982cbf9980bb73b8f93d783aaa31e3daf06ff4275d2840561
title: Einstein Generative AI for Consumer Goods Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_einstein_embeddedai_cg_pilot.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_einstein_embeddedai_cg_pilot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ab614e37d4848df960f2aee9eb39b6add640df114edad8d56fc888f3d659900
description: Use generative AI capabilities for comprehensive account performance evaluations, or inventory deviations. You can view the summary, insights, or recommendations through the Einstein Quick Insights component added to the object.
products:
  - Consumer Goods
release: "264"
---
# Einstein Generative AI for Consumer Goods Cloud

Use generative AI capabilities for comprehensive account performance evaluations, or inventory deviations. You can view the summary, insights, or recommendations through the Einstein Quick Insights component added to the object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consider Goods Cloud, Agentforce for Consumer Goods and the <a href="https://help.salesforce.com/s/articleView?id=ind.cg_licenses_embeddedai.htm&amp;release=264.0.0&amp;type=5" title="To prepare your Salesforce org for the generative AI capabilities available in Consumer Goods Cloud, make sure you have the required licenses for your Salesforce org.">required add-ons</a>.</td></tr></tbody></table>

**Important**: This tool uses generative AI, which can produce inaccurate or harmful responses. Before using, review the output for accuracy and safety. You assume responsibility for how the outcomes of Einstein are applied to your organization. For more information, see [About Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5&language=en_US).

## Health Assessment for Managed Accounts with Einstein

Health assessment gives you:

- Highest- or lowest-performing products, brands, or categories of an account.
- Total revenue from orders within a particular time duration.
- Challenges faced by underperforming accounts based on visit feedback, customer reported tasks, and customer asset audits.

Account performance can help you with performance analysis of accounts.

## Inventory Deviations with Einstein

Inventory deviations give you:

- Discrepancies during inventory reconciliation (for example, expected product checkout quantity versus actual checkout quantity).
- List of products on a truck that aren’t part of the check-in document.

Inventory deviations can help you identify the most common reasons for inventory deviations.

## Prompts Templates for Consumer Goods Cloud

A prompt is the set of detailed instructions that you give an Large Language Model (LLM). A great prompt is like a recipe. It gives specific information about the situation, data, instructions, and limits that help the model make accurate and personalized results. The output that the LLM generates is called a response.

In Consumer Goods Cloud, prompts use the invocable actions in Apex classes to return data from objects and generate a response. You can even create a customizable invocable action to retrieve data as needed. To know more about prompts, See [Get to Know Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_get_to_know.htm&type=5&language=en_US).

- **[Required Licenses for Einstein Generative AI in Consumer Goods Cloud](https://help.salesforce.com/s/articleView?id=ind.cg_licenses_embeddedai.htm&release=264.0.0&type=5)**  
    To prepare your Salesforce org for the generative AI capabilities available in Consumer Goods Cloud, make sure you have the required licenses for your Salesforce org.
- **[Enable Einstein Generative AI in Consumer Goods Cloud](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_org_pref_embedded_ai.htm&release=264.0.0&type=5)**  
    Before you get started with generative AI, enable Einstein in Consumer Goods Cloud from the Setup page.
- **[Assign Permission Sets to Consumer Goods Cloud’s Einstein Generative AI Users](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_assign_permsets_embedded_ai_users.htm&release=264.0.0&type=5)**  
    Provide users with the required permission sets to access and use the Einstein generative AI features in Consumer Goods Cloud.
- **[Configure Consumer Goods Cloud Generative AI Invocable Actions](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_configure_settings_for_invocable_actions.htm&release=264.0.0&type=5)**  
    Configure the custom system settings for Apex variables in the out-of-the-box Apex classes shipped with the Consumer Goods Cloud managed package. These settings determine the number of records fetched from the objects and are used by the prompts. Perform this task only if you want to modify the default configurations for the variables in the invocable actions.
- **[Create a Health Assessment Prompt for Consumer Goods Cloud Managed Accounts](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_health_assessment_prompt.htm&release=264.0.0&type=5)**  
    With the prompt template, create ‌a prompt that provides the health assessment of an account as a response. You can customize the prompt to show the highest-selling, lowest-selling products or the total revenue from all products. Activate the prompt that generates the performance summary on the Account page.
- **[Create a Prompt for Inventory Deviations in Consumer Goods](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_inventory_deviation_prompt.htm&release=264.0.0&type=5)**  
    With the prompt template, create a prompt that shows the inventory deviations for an account. You can customize the prompt to show a summary, analytics, or both. You must activate the prompt that generates the inventory deviations on the Warehouse page.
- **[Configure the Einstein Quick Insights for Account and Warehouse Objects in Consumer Goods Cloud](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_configure_einstein_summary_component.htm&release=264.0.0&type=5)**  
    Add Quick Insights to the Account and Warehouse object record pages so that your users can generate summaries and provide information to customers. You can determine which prompts appear in the summary component for users to choose.
- **[Get Health Assessment for a Managed Account in Consumer Goods Cloud](https://help.salesforce.com/s/articleView?id=ind.cg_task_user_generate_health_assessment_account.htm&release=264.0.0&type=5)**  
    Users can get a performance analysis of an account in the Quick Insights section.
- **[Get Inventory Deviations for a Warehouse](https://help.salesforce.com/s/articleView?id=ind.cg_task_user_generate_inventory_deviations.htm&release=264.0.0&type=5)**  
    Users can view and identify ‌inventory deviations post inventory reconciliation based on the chosen prompt in the Quick Insights section for a warehouse.

#### See Also

- [Salesforce Help: Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai.htm&type=5&language=en_US)
- [Salesforce Help: Einstein Summary](https://help.salesforce.com/s/articleView?id=ind.einstein_summary.htm&type=5&language=en_US)