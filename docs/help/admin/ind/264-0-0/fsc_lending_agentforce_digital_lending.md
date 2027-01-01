---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ebc79b8dd4675fc098e55c5b7025fe3558136aa517b995b27200ce1c411e2cec
title: Agentforce Loan Product Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_agentforce_digital_lending.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_agentforce_digital_lending.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12947deff72b5b6c6b5af1a59b653864fcff59e2d10d6bb6012c8d1e2b9d17c7
description: Transform loan product inquiries by automating responses to common questions. Provide information on interest rates, terms, and available offers. Enhance customer satisfaction and enable loan officers to focus on complex financial discussions and relationship management.
products:
  - Financial Services
release: "264"
---
# Agentforce Loan Product Assistance

Transform loan product inquiries by automating responses to common questions. Provide information on interest rates, terms, and available offers. Enhance customer satisfaction and enable loan officers to focus on complex financial discussions and relationship management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Make sure you review the available resources for [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&language=en_US) and [Agentforce](https://help.salesforce.com/s/articleView?id=ai.copilot_intro.htm&language=en_US) before you implement Agentforce for your company as per your requirements.

The Lending Product Discovery for Loan Product Assistance topic includes these actions and associated flows. To configure any element of the flows, see [Automate Your Business Processes with Salesforce Flow](https://help.salesforce.com/s/articleView?id=platform.platform_automation.htm&language=en_US).

   
| Agent Action | Reference Action Type & Name | Flow Description | Examples of what can be configured in this flow |
| --- | --- | --- | --- |
| [Retrieve Loan Product Categories](https://help.salesforce.com/s/articleView?id=ai.agent_ref_digital_lending_loan_prod_categories.htm&language=en_US) | Flow: Retrieve Picklist Value Info Records | Retrieves the picklist value info records associated with the Family picklist field on the Product2 record. | You can configure this flow to match your business logic and validation requirements. |
| [Retrieve Products By Category](https://help.salesforce.com/s/articleView?id=ai.agent_ref_digital_lending_retrieve_loan_prod_by_categories.htm&language=en_US) | Flow: Retrieve Product Records By Category | Retrieves the active product records that belong to the product category that was passed into the flow. | You can configure this flow to match your business logic and validation requirements. |
| [Retrieve Product Details](https://help.salesforce.com/s/articleView?id=ai.agent_ref_digital_lending_product_details.htm&language=en_US) | Flow: Retrieve Product and Product-Related Details | Retrieves the details of the product and product-related records. | You can configure this flow to match your business logic and validation requirements. |
| [Retrieve Programs By Product](https://help.salesforce.com/s/articleView?id=ai.agent_ref_digital_lending_programs_by_product.htm&language=en_US) | Flow: Retrieve Programs For Product | Retrieves the program records associated with a product that was passed into the flow. | You can configure this flow to match your business logic and validation requirements. |
| [Retrieve Program Details](https://help.salesforce.com/s/articleView?id=ai.agent_ref_digital_lending_program_details.htm&language=en_US) | Flow: Retrieve Program and Program-Related Details | Retrieves the details of the program and program-related records. | You can configure this flow to match your business logic and validation requirements. |
| [Analyze Estimated Loan Amount](https://help.salesforce.com/s/articleView?id=ai.agent_ref_digital_lending_analyze_estimated_loan_amount.htm&language=en_US) | Flow: Analyze Estimated Loan Amount | Analyzes the estimated loan amount a borrower can afford by using the details passed into the flow. | You can configure this flow to match your business logic and validation requirements. |

- **[Considerations for Agentforce Loan Product Assistance](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_loan_prod_asst_considerations.htm&release=264.0.0&type=5)**  
    Before creating an agent using the Loan Product Assistance template, consider supported functionality, usage, limitations and allowances, and limits.
- **[Get Your Digital Origination for Lending Org Ready to Use Agentforce](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_loan_prod_assistance_enable.htm&release=264.0.0&type=5)**  
    Before you get started with Loan Product Assistance Agentforce Service Agent, create records and permission sets.
- **[Set Up Agentforce Loan Product Assistance](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_loan_prod_assistance_setup.htm&release=264.0.0&type=5)**  
    Agentforce Service agents can efficiently support customers by handling common loan product inquiries. The Loan Product Assistance template provides a streamlined way to manage borrower questions, delivering information on loan categories, specific products, and their respective programs.
- **[Loan Product Assistance Topic Reference](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_loan_prod_assistance_topic_reference.htm&release=264.0.0&type=5)**  
    A topic defines an agent's range of capabilities for a particular job to be done. Topics help agents identify the types of user requests, determine the scope of requests, make decisions, and perform actions. Loan Product Assistance includes a standard topic specifically designed for loan product inquiries in Digital Lending.