---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba56d58ceb0f1192725e31310ee8e92571be475a925f64a90ee0265eab96d090
title: Decision Explainer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/concept_decision_explainer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.concept_decision_explainer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ecf3906a00070819325c618593a3cb757a5d72365661a4b4eb705eca09add61
description: Decision Explainer is a service that provides insights into why a business rule generated a specific result.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Decision Explainer

Decision Explainer is a service that provides insights into why a business rule generated a specific result.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Decision Explainer is enabled</td></tr></tbody></table>

Decision Explainer has setup objects that capture logs for how a rule or an expression set ran, making it easy for reviewers to explain the outcome of the rule to users. For example, a student wants to know why they received a lesser discount on their course fee than what they expected. With Decision Explainer, the student application reviewer can check the application's history and the expression set that's used to evaluate the application, and provide the student the reason for receiving a lesser discount.

- **[Create Application Subtype Definitions](https://help.salesforce.com/s/articleView?id=ind.create_application_subtype_definitions.htm&release=264.0.0&type=5)**  
    Create application subtype definitions to define the types of applications used in your Decision Explainer entities.
- **[Create Business Process Type Definitions](https://help.salesforce.com/s/articleView?id=ind.create_business_process_type_definitions.htm&release=264.0.0&type=5)**  
    Define the types of business processes that are applied to a rule.
- **[Create Explainability Action Definitions](https://help.salesforce.com/s/articleView?id=ind.create_explainability_action_definitions.htm&release=264.0.0&type=5)**  
    Define where the metadata of your business rules is stored.
- **[Create Explainability Action Versions](https://help.salesforce.com/s/articleView?id=ind.create_explainability_action_versions.htm&release=264.0.0&type=5)**  
    Define and store versions of the explainability actions used by business rules that use Decision Explainer.
- **[Decision Explainer Default Limits](https://help.salesforce.com/s/articleView?id=ind.decision_explainer_default_limits.htm&release=264.0.0&type=5)**  
    To ensure optimal performance, consider these default limits while using Decision Explainer to retrieve action logs. If your business requires any default limits to be raised, contact Salesforce customer support for further guidance.
- **[Decision Explainer for Developers](https://help.salesforce.com/s/articleView?id=ind.decision_explainer_for_developers.htm&release=264.0.0&type=5)**  
    Developers in your Salesforce org can employ Decision Explainer developer resources to use and extend the Decision Explainer functionality.
- **[Decision Explainer for Expression Sets](https://help.salesforce.com/s/articleView?id=ind.decision_explainer.htm&release=264.0.0&type=5)**  
    Use Decision Explainer with Business Rules Engine to show your users explanations for the results of steps in an expression set, and to capture action logs for expression set runs. Store explanations for expression steps in explainability message templates. And then add the templates to your expression set steps for which you want to show explanations. When you simulate the expression set version, switch to the Concise view option to preview how your users see the explanations.