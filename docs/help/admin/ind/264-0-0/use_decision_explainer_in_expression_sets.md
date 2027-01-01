---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee1934ac9cd452967b2bf3c0751ebd51d84f4f8352b776837049a2eaca0a0795
title: Show Rule Explanations to Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/use_decision_explainer_in_expression_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.use_decision_explainer_in_expression_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c310f0b956c6948c425f998f966a09bf2eeda447870aa1fbe853e82c1709b7f9
description: When Decision Explainer is available in your Salesforce org, you can show your users the explanations for expression set version step results. The explanations are stored in explainability message templates that your admin creates and maintains.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Show Rule Explanations to Users

When Decision Explainer is available in your Salesforce org, you can show your users the explanations for expression set version step results. The explanations are stored in explainability message templates that your admin creates and maintains.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for Industries clouds that have Business Rules Engine and Decision Explainer enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3029e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3029e69 ">To modify the expression set version configuration to show explanations to external
              users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3029e69 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3029e69 ">To select an explainability message template for an expression set version
              step:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3029e69 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3029e69 ">To run expression set versions where explanations are shown to external users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3029e69 ">
              <p>Rule Engine Designer </p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">Rule Engine Runtime</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3029e69 ">To access the Decision Explainer Log History component</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3029e69 ">
              <p>Manage Flows </p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">View Developer Name</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher (![App explorer icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/app_explorer.png)), find and select **Business Rules Engine**.
2. Click the app navigation menu, and then select **Expression Sets**.
3. Select the expression set.
4. On the Related tab of the selected expression set, select the version that you want to show explanations for, to external users, and then click **Open in Expression Set Builder**.
5. To open the Properties panel for the version, click ![Version properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/properties_gear_icon.png).
6. Select **Show decision explanation**, and then save your changes.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_tip.png)
    
    Tip When you configure an expression set version to show decision explanations, the action logs for the expression set run show the explainability messages added to the version steps by default. This behavior applies even when you deselect the Show decision explanation option after adding the messages to expression set version steps. To specifically exclude decision explanations from action logs, exclude the `actionContextCode` and the `explainabilitySpecName` properties from the API request for running expression sets.
7. On the Expression Set Builder canvas, select the step element that you want to show the explanation for.
8. To open the Element Details panel for the selected element, click ![Element details icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/bre_element_details.png).
9. Select **Show decision explanation**.
10. To include the explanation of a subexpression step in the overall rule explanation, select **Explain Subexpression**
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)
    
    Note Enabling this setting may impact performance.
11. Select explainability message templates:
    
    - For the When Step Returns Output field, click ![Search icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/search_icon.png), and then select an explainability message template for the combination of the selected step element and the Passed result type.
    - For the When Step Errors field, click ![Search icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/search_icon.png), and then select an explainability message template for the combination of the selected step element and the Failed result type.
    - For the When Step Returns No Output field, click ![Search icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/search_icon.png), and then select an explainability message template for the combination of the selected step element and the No Result result type.
        
        The No Result result type applies only to Lookup Table steps.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_warning.png)
    
    Warning Your external users see the explanation messages that you add to the selected steps. So, make sure that your explanations don’t include any confidential information.
12. If any selected explainability message templates include tokens, map the tokens to the resources from the expression set version.
    
    The ![map tokens icon next to the selected template.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/map_tokens_icon.png) icon next to the selected explainability message template indicates that the template has tokens that require mapping.
    
    1. Click ![map tokens icon next to the selected template.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/map_tokens_icon.png) next to the template.
    2. On the Customize Decision Explanation window, in the search bar next to each token, search for and select a resource.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)
        
        Note You can map the tokens to local resources or resources that are created by using Resource Manager, object field aliases, and variables that are imported from the lookup tables in the expression set version. You can’t map the tokens to list variables from context definitions.
        
        ![Token mapping window to customize template messages.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/customize_explanation.png)
        
        The message preview is updated to show the mapped resources.
    3. In the Preview section, verify the customized message.
    4. Click **Done**.
13. Save your changes.
14. To preview how the explanations appear to your users, simulate the version, and select **Concise View**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_tip.png)
    
    Tip To enable service reps to see explanations in the object, you must add the Decision Explainer Log History component on the record page of the object within whose context the expression set is run. Go to the record page, then from Setup, click **Edit Page** and drag Decision Explainer Log History from Components to the page.

#### See Also

- [_Salesforce Help_: Create Expression Set Message Tokens](https://help.salesforce.com/s/articleView?id=ind.task_create_expression_set_message_tokens.htm&release=264.0.0&type=5 "Expression set message tokens serve as placeholders for specific values from an expression set version within an explainability message template. Without tokens, the explanation messages would be static and unable to reflect the specific data involved in a particular execution of the rule. Create a token, and then map it to actual resources to dynamically display relevant data in explanation messages.")
- [_Salesforce Help_: Create an Explainability Message Template](https://help.salesforce.com/s/articleView?id=ind.create_explainability_message_templates.htm&release=264.0.0&type=5 "Explainability message templates store explanation messages, and can be referenced in an expression set version step to explain the step’s result. You can use expression set message tokens in your message templates as placeholders for expression set version resources. Rule designers can then map the tokens to the resources from the expression set version where the template is used. When the expression set runs, the explanations dynamically show the values of the mapped resources.")