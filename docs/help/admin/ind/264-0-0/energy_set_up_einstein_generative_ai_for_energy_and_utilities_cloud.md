---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8d3d43259987662501e942fa85a42b724055a65ce136a31858d52f434f77de2
title: Set Up Einstein Generative AI for Energy and Utilities Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_set_up_einstein_generative_ai_for_energy_and_utilities_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_set_up_einstein_generative_ai_for_energy_and_utilities_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b8ff916aad2301ed1dd0bf81748c2a9102c041db403ee23fbe758fda9cd89c9
description: Boost your service reps’ efficiency with Einstein generative AI in Energy and Utilities Cloud. You can generate account summaries, high bill analyses, and bill comparisons quickly with Einstein generative AI.
products:
  - Energy and Utilities
release: "264"
---
# Set Up Einstein Generative AI for Energy and Utilities Cloud

Boost your service reps’ efficiency with Einstein generative AI in Energy and Utilities Cloud. You can generate account summaries, high bill analyses, and bill comparisons quickly with Einstein generative AI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Professional, Enterprise, Performance, Unlimited, and Developer Editions with Energy and Utilities Cloud</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note This tool uses generative AI, which can produce inaccurate or harmful responses. Before using, review the output for accuracy and safety. You assume responsibility for how the outcomes of Einstein are applied to your organization. For more information, see [About Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5&language=en_US).

Einstein Summary is a component on the Agent Console app that helps service reps generate summaries of account records. These prompt templates are provided in the org:

- Summarize Energy Account
- Suggest Clean Energy Programs
- Summarize Recent Engagement Interactions
- Summarize Recent Cases

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note You can’t use custom prompts in the Einstein Summary component.

Billing Insights is a component that uses natural language processing to generate summaries of billing data in the Billing and Usage tab of the Agent Console. These prompt templates are provided in the org:

- Summarize High Bill
- Compare Last Two Bills

You can optimally customize the Billing Insights component. First, create a custom prompt template using the Energy Billing Insights prompt template type, to tailor the output of Billing Insights to your specific needs. You must configure grounding data for the custom prompt template using merge fields. See [Create a Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_build_template.htm&type=5&language=en_US) and [Ground Prompt Templates with Salesforce Resources](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_ground_template.htm&type=5&language=en_US).

When you have the new prompt template with Energy Billing Insights set as the prompt template type, open the Agent Console app, edit the Account page, then click the Billing & Usage tab, then in the Billing Insights component, swap the old template names for your new ones in the top-right corner, and save and activate your changes.

- **[Add Einstein Summary to the Account Object](https://help.salesforce.com/s/articleView?id=ind.energy_add_einstein_summaries_to_the_account_object.htm&release=264.0.0&type=5)**  
    Embed the Einstein Summary component to the Agent Console app so service reps can generate summaries of an account record. The component uses the Summarize Energy Account prompt template to generate a summary of the account's key information. Once you add the component, you can configure it to display the summary in a specific location on the page.
- **[(Optional) Add Billing Insights to the Account Object](https://help.salesforce.com/s/articleView?id=ind.energy_add_billing_insights_to_the_account_object.htm&release=264.0.0&type=5)**  
    The Billing Insights component is available on the out-of-the-box Account record page, but if you have a custom Account record lightning page, you must either deactivate the custom page or add the component to the page manually.