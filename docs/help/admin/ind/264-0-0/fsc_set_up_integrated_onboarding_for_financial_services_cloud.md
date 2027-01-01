---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc251445ce0e25e242b428f1a2a8e3060f05f7991da0c9c935c1b5fd532e603f
title: Set Up Integrated Onboarding for Financial Services Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_set_up_integrated_onboarding_for_financial_services_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_set_up_integrated_onboarding_for_financial_services_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d5ccbb3ba93806ef31283bd4a95b4b3c717a69e48b11fe6dd7b505d7110ec4b
description: Give your users a head start in the onboarding journey. Turn on the Sample Onboarding Application template setting and set up your org to get started with onboarding applicants. The setup includes activating flows, creating products for applicants, deploying the sample OmniScripts, and more.
products:
  - Financial Services
release: "264"
---
# Set Up Integrated Onboarding for Financial Services Cloud

Give your users a head start in the onboarding journey. Turn on the Sample Onboarding Application template setting and set up your org to get started with onboarding applicants. The setup includes activating flows, creating products for applicants, deploying the sample OmniScripts, and more.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have the <span>Financial Services Cloud</span> enabled</td></tr></tbody></table>

- To connect with external systems for identity verification and Anti Money Laundering (AML) screening, you can create integration definitions.
- To assess the risk of the applicant, set up expression sets that categorize each applicant based on their risk factors.
- To process the approval of Party Profile records, create approval processes that define the steps involved in approving or rejecting a Party Profile record.

- **[Enable Integrated Onboarding in Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_enable_integrated_onboarding.htm&release=264.0.0&type=5)**  
    To enable the sample onboarding app in your Salesforce org, enable the Sample Onboarding Application template setting. By enabling this setting, you get access to the objects and flows necessary to onboard applicants.
- **[Set Up Products to Onboard Applicants](https://help.salesforce.com/s/articleView?id=ind.fsc_set_up_products_for_onboarding.htm&release=264.0.0&type=5)**  
    Create products for which you want to onboard your applicants. For example, Savings Account and Checking Account.
- **[Activate Flows to Onboard Applicants](https://help.salesforce.com/s/articleView?id=ind.fsc_activate_flows_for_onboarding.htm&release=264.0.0&type=5)**  
    The sample onboarding app template includes flows and flow orchestrations that help automate the onboarding process. When you enable the sample app in your Salesforce org, if the flows for onboarding aren’t in the active state, clone and activate the new version before you begin to onboard applicants.
- **[Deploy the Sample Templates to Onboard Applicants](https://help.salesforce.com/s/articleView?id=ind.fsc_deploy_sample_templates_for_onboarding.htm&release=264.0.0&type=5)**  
    Deploy the prebuilt templates for onboarding that add sample OmniScripts, Integration Procedures, Omnistudio Data Mappers, and assessment questions to your Salesforce org. After you deploy, you can customize the sample templates to suit your business needs.
- **[Add the Sample OmniScript to the Assessment Record Page Layout](https://help.salesforce.com/s/articleView?id=ind.fsc_add_the_sample_onboarding_omniscript_to_the_assessment_record_page_layout.htm&release=264.0.0&type=5)**  
    Add the sample FSC\_Onboarding OmniScript to the Assessment record page layout, so that your users can launch the OmniScript from the Assessment record page. The sample OmniScript provides your users a guided experience through the onboarding process.
- **[Set Up Integrations to Run Identity Verification and Anti-Money Laundering (AML) Screening for Applicants](https://help.salesforce.com/s/articleView?id=ind.fsc_set_up_integrations_to_run_identity_verification_and_anti_money_laundering_aml_screening_for_applicants.htm&release=264.0.0&type=5)**  
    To connect Salesforce with an external system for AML screening and identity verification checks for applicants, create integration definitions. Then, call the integration definition from an invocable action within a flow or from an integration procedure in an OmniScript.
- **[Set Up Decision Matrices and Build an Expression Set](https://help.salesforce.com/s/articleView?id=ind.fsc_set_up_decision_matrices_and_build_an_expression_set.htm&release=264.0.0&type=5)**  
    Use the Business Rules Engine to apply advanced logic and automate the decision-making process when onboarding an applicant.
- **[Set Up an Approval Process to Approve Party Profile Records](https://help.salesforce.com/s/articleView?id=ind.fsc_set_up_an_approval_process_to_approve_party_profile_records.htm&release=264.0.0&type=5)**  
    To automate the review of Party Profile records that were created for onboarding applicants, create an approval process. Use approval processes to specify the sequence of steps that are necessary to approve a record.
- **[Create and Configure a Queue](https://help.salesforce.com/s/articleView?id=ind.fsc_create_and_configure_a_queue.htm&release=264.0.0&type=5)**  
    Create a queue and specify the set of objects that are supported by the queue, and the set of users that are allowed to retrieve records from the queue.