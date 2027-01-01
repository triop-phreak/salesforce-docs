---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7d0303dad6265b1d41b93f78030ca3616bf719e0ff5188e2192a095555076ce
title: Einstein Summary for Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_einstein_summary_for_insurance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_einstein_summary_for_insurance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ded32aacd49688b9aa08f5bcd4519285529d9786abc427d421c635e2e83c877
description: Empower your customer service representatives (CSRs) or captive agents to quickly generate a summary of the information stored in Account or Claim records by using Einstein Summary. The summary provides key details such as the policy name and type, standard premium, coverage details, or claim details. This feature improves operational efficiency and reduces response times. As a result, customer satisfaction increases, leading to better business outcomes.
products:
  - Insurance
release: "264"
---
# Einstein Summary for Insurance

Empower your customer service representatives (CSRs) or captive agents to quickly generate a summary of the information stored in Account or Claim records by using Einstein Summary. The summary provides key details such as the policy name and type, standard premium, coverage details, or claim details. This feature improves operational efficiency and reduces response times. As a result, customer satisfaction increases, leading to better business outcomes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong class="uicontrol">REQUIRED EDITIONS</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Enterprise</strong>, <strong class="uicontrol">Performance</strong>, and <strong class="uicontrol">Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_einstein_summary_add_ons_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users leverage Einstein generative AI in their Salesforce org through supported editions, add-ons, and permissions.">required add-ons</a>.</td></tr></tbody></table>

To view the summary, drag the Einstein Summary component to a record page and configure the attributes. Einstein Summary uses template-triggered prompt flows to retrieve grounding data from object records. The prompt templates used are:

- Summarize Insurance Account
- Summarize Insurance Claim

SEE ALSO:

[Einstein Summary](https://help.salesforce.com/s/articleview?id=ind.einstein_summary.htm&type=5)

[Record Summary Prompt Templates for Insurance](https://help.salesforce.com/s/articleView?id=ind.insurance_record_summary_prompt_templates_for_fsc_insurance.htm&release=264.0.0&type=5 "To generate summaries of Account, Insurance Policy, and Claim records, the Einstein Copilot for Insurance or Einstein Summary for Insurance uses record summary prompt templates.")

- **[Einstein Generative AI Add-Ons and Permissions](https://help.salesforce.com/s/articleView?id=ind.insurance_einstein_summary_add_ons_and_permissions.htm&release=264.0.0&type=5)**  
    Users leverage Einstein generative AI in their Salesforce org through supported editions, add-ons, and permissions.
- **[Turn On Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ind.insurance_enable_einstein_generative_ai.htm&release=264.0.0&type=5)**  
    To use the Einstein generative AI features to generate a summary from records, turn on the Einstein Generative AI preferences in Setup.
- **[Add an Einstein Summary to a Record Page](https://help.salesforce.com/s/articleView?id=ind.insurance_add_an_einstein_summary_to_a_record_page.htm&release=264.0.0&type=5)**  
    Enable your customer service representatives (CSRs) or captive agents to quickly generate a summary of the information stored in Account or Claim records by using Einstein Summary. To use Einstein Summary, add the Einstein Summary component to an Account or Claim record page.
- **[Generate a Summary](https://help.salesforce.com/s/articleView?id=ind.insurance_generate_a_summary.htm&release=264.0.0&type=5)**  
    Obtain a summary on the Account or Claim record page by using the Generate functionality. The summary includes insurance policy details, active coverages, or claim specifics. This comprehensive overview enhances agent efficiency by reducing time spent in searching for information.