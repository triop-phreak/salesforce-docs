---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d675f622a27b3dfcb0b6981c0260d4203204c6ed7a666ce30bfa690e6d8bdd5
title: Call an Expression Set from an Omniscript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/invoke_expression_set_omniscripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.invoke_expression_set_omniscripts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6cc5bda613154d904d6b717be7f1cc0e9296076f9e527bf74b3fff161b0d163
description: To call an expression set that has at least one active version from an Omniscript, and to return the specified expression set’s results to the Omniscript, use the Expression Set Action.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Call an Expression Set from an Omniscript

To call an expression set that has at least one active version from an Omniscript, and to return the specified expression set’s results to the Omniscript, use the Expression Set Action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7632e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7632e69 ">To access Omnistudio to create and modify an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7632e69 ">Omnistudio Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7632e69 ">To access Business Rules Engine to create and activate an expression
              set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7632e69 ">Rules Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7632e69 ">To call an expression set from an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7632e69 ">Omnistudio Admin</td>

          </tr>
        </tbody>
      </table>

To call expression sets that use Decision Explainer, define **actionContextCode** and **explainabilitySpecName** as keys in the Omniscript under Expression Set Action Properties.

1. From the App Launcher (![App launcher icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/app_explorer.png)), find and select **Omnistudio**.
2. From the app navigation menu, select **Omniscripts**.
3. Select the Omniscript and the version from which you want to call the expression set.
4. Expand the step from which you want to call the expression set.
5. From the Build section, under Inputs, drag the input fields that are relevant to the inputs that your expression set uses.
    
    For example, if the expression set that you call uses values from the input variables AnnualFees, Age, and GPA to calculate the discounted student fees, add these input fields:
    
     
    | Input Field Type | FIELD Name |
    | --- | --- |
    | Number | Age |
    | Number | GPA |
    | Currency | Fees |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)
    
    Note Ensure that the input field name matches the name of the input variable that’s used in the expression set. You can specify field labels of your choice.
6. From the Build section, under Actions, drag **Expression Set Action** and place it below the input fields.
7. Select the action, and then under the Properties section:
    
    1. Enter a name, and if necessary, a label for the action.
    2. Expand **Remote Properties**.
    3. For Configuration Name, enter the name of the expression set that you want to call.
    4. Expand **Send/Response Transformations**.
    5. For Send JSON Path, enter the name of the step to which you added the input fields.
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_tip.png)
        
        Tip Specifying the step name that contains the input field ensures that information from the step is passed to the expression set only, rather than to the entire Omniscript JSON.
    6. For Send JSON node, enter a name that you want to specify as the root node name in the outgoing response.
        
        For example, my\_input.
8. To test whether the Omniscript calls the expression set successfully, click **Preview**.
9. Enter values for the input fields in the relevant Omniscript step, and then run the Omniscript.
    
    ![Omniscript preview screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/omniscript_expression_set_action.png)
10. To view the results of the expression set action, expand the step that contains the input fields and the expression set action, and then under Action Debugger, expand **Response**.
    
    ![Omniscript action debugger](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/omniscript_action_debugger.png)
    
    Here, ID represents the Send JSON node that you specified, and DiscountedFees represents the output variable defined in the expression set that the Omniscript called.