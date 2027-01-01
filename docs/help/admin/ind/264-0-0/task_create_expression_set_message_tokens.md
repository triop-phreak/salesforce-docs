---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0d2e77f7b0e5d713e4bd877e9e32dca2e77ce74231310fa1fb55a37c9cd01ec
title: Create Expression Set Message Tokens
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/task_create_expression_set_message_tokens.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.task_create_expression_set_message_tokens.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8d4054beb89738e9acaa833f45a2544fcbefaafeeff93cc190401c79ab8f311
description: Expression set message tokens serve as placeholders for specific values from an expression set version within an explainability message template. Without tokens, the explanation messages would be static and unable to reflect the specific data involved in a particular execution of the rule. Create a token, and then map it to actual resources to dynamically display relevant data in explanation messages.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Expression Set Message Tokens

Expression set message tokens serve as placeholders for specific values from an expression set version within an explainability message template. Without tokens, the explanation messages would be static and unable to reflect the specific data involved in a particular execution of the rule. Create a token, and then map it to actual resources to dynamically display relevant data in explanation messages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for Industries clouds that have Business Rules Engine and Decision Explainer enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35154e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35154e69 ">To create tokens:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35154e69 ">Decision Explainer Service Access </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35154e69 ">To use tokens in explainability message templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35154e69 ">Decision Explainer Service Access </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35154e69 ">To map tokens from an explainability message template to expression set version
              resources:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35154e69 ">Rule Engine Designer</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Expression Set Message Token, and then select **Expression Set Message Token**.
2. Click **New Expression Set Message Token.**
3. Enter a name for the token.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_tip.png)
    
    Tip Enter a unique name that begins with a letter and doesn’t contain spaces, special characters, or consecutive underscores.
4. Enter a label.
5. Enter a description.
6. Save the expression set message token.

#### See Also

- [_Salesforce Help_: Create an Explainability Message Template](https://help.salesforce.com/s/articleView?id=ind.create_explainability_message_templates.htm&release=264.0.0&type=5 "Explainability message templates store explanation messages, and can be referenced in an expression set version step to explain the step’s result. You can use expression set message tokens in your message templates as placeholders for expression set version resources. Rule designers can then map the tokens to the resources from the expression set version where the template is used. When the expression set runs, the explanations dynamically show the values of the mapped resources.")
- [_Salesforce Help_: Show Rule Explanations to Users](https://help.salesforce.com/s/articleView?id=ind.use_decision_explainer_in_expression_sets.htm&release=264.0.0&type=5 "When Decision Explainer is available in your Salesforce org, you can show your users the explanations for expression set version step results. The explanations are stored in explainability message templates that your admin creates and maintains.")