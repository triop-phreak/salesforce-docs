---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a246fbf7ba89c99792d984483889fcdfce95c013a8fccae7abce78c924c44b9
title: Decision Explainer for Expression Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/decision_explainer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.decision_explainer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5437a934ac86ada6f3c24bb50420891448fcedc9487f39c52dc2ace16badb53a
description: Use Decision Explainer with Business Rules Engine to show your users explanations for the results of steps in an expression set, and to capture action logs for expression set runs. Store explanations for expression steps in explainability message templates. And then add the templates to your expression set steps for which you want to show explanations. When you simulate the expression set version, switch to the Concise view option to preview how your users see the explanations.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Decision Explainer for Expression Sets

Use Decision Explainer with Business Rules Engine to show your users explanations for the results of steps in an expression set, and to capture action logs for expression set runs. Store explanations for expression steps in explainability message templates. And then add the templates to your expression set steps for which you want to show explanations. When you simulate the expression set version, switch to the Concise view option to preview how your users see the explanations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for Industries clouds that have Business Rules Engine and Decision Explainer enabled</td></tr></tbody></table>

Decision Explainer is a service that provides insight into why a business rule generated a specific result. For example, a student wants to know why they received a lesser discount on their course fee than what they expected. With Decision Explainer, the student application reviewer can check the application's history and the expression set that's used to evaluate the application, and provide the student the reason for receiving a lesser discount.

- **[Create Expression Set Message Tokens](https://help.salesforce.com/s/articleView?id=ind.task_create_expression_set_message_tokens.htm&release=264.0.0&type=5)**  
    Expression set message tokens serve as placeholders for specific values from an expression set version within an explainability message template. Without tokens, the explanation messages would be static and unable to reflect the specific data involved in a particular execution of the rule. Create a token, and then map it to actual resources to dynamically display relevant data in explanation messages.
- **[Create an Explainability Message Template](https://help.salesforce.com/s/articleView?id=ind.create_explainability_message_templates.htm&release=264.0.0&type=5)**  
    Explainability message templates store explanation messages, and can be referenced in an expression set version step to explain the step’s result. You can use expression set message tokens in your message templates as placeholders for expression set version resources. Rule designers can then map the tokens to the resources from the expression set version where the template is used. When the expression set runs, the explanations dynamically show the values of the mapped resources.
- **[Show Rule Explanations to Users](https://help.salesforce.com/s/articleView?id=ind.use_decision_explainer_in_expression_sets.htm&release=264.0.0&type=5)**  
    When Decision Explainer is available in your Salesforce org, you can show your users the explanations for expression set version step results. The explanations are stored in explainability message templates that your admin creates and maintains.
- **[Disable Decision Explanations for Expression Set Version Steps](https://help.salesforce.com/s/articleView?id=ind.disable_decision_explainer_for_a_step.htm&release=264.0.0&type=5)**  
    To remove the explainability message templates assigned to an expression set version step, open the version in Expression Set Builder and deselect Show decision explanation for the step. You can disable decision explanations for expression set version steps only if the version is inactive.
- **[Show Rule Explanations to Users (Example)](https://help.salesforce.com/s/articleView?id=ind.show_rule_explanations_to_external_users_example.htm&release=264.0.0&type=5)**  
    This example shows how you can configure an expression set version to show step-result explanations to external users. The example also shows how to preview the explanations that your users see.
- **[Compare Expression Set Runs with Decision Explainer](https://help.salesforce.com/s/articleView?id=ind.bre_compare_expression_set_runs.htm&release=264.0.0&type=5)**  
    To analyze why an expression set generated different outputs for each run, enable Decision Explainer for expression set versions, and then use the Compare option on the Decision Explainer Log History component. Decision Explainer logs are generated in the context of object records that an expression set is run for. To use the Compare option, the Decision Explainer Log History component must be enabled on the record page of the object within whose context the expression set is run.
- **[Explainability Message Templates for Developers](https://help.salesforce.com/s/articleView?id=ind.explainability_message_templates_for_developers.htm&release=264.0.0&type=5)**  
    Developers in your Salesforce org can use developer resources to use and extend explainability message templates.