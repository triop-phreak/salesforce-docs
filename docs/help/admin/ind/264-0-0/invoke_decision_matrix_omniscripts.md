---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15ada709ae594f1a6e519c13da338f7f2d975b7faf3afcd470beedaeaa6eea1f
title: Call a Lookup Table from an Omniscript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/invoke_decision_matrix_omniscripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.invoke_decision_matrix_omniscripts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 665c8c0633e79cfc9cc99837dbab41440eae14b5311c75419f8275203d0791ba
description: To call a lookup table that has at least one active version from an Omniscript, and to return the specified matrix’s results to the Omniscript, use the Decision Matrix Action.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Call a Lookup Table from an Omniscript

To call a lookup table that has at least one active version from an Omniscript, and to return the specified matrix’s results to the Omniscript, use the Decision Matrix Action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28423e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28423e69 ">To access Omnistudio to create and modify an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28423e69 ">Omnistudio Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28423e69 ">To access Business Rules Engine to create and activate a lookup table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28423e69 ">Rules Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28423e69 ">To call a lookup table from an Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28423e69 ">Omnistudio Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher (![App launcher icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/app_explorer.png)), find and select **OmniScripts**.
2. Select the Omniscript and the version from which you want to call the lookup table.
3. Expand the step from which you want to call the lookup table.
4. From the Build section, under Inputs, drag the input fields that are relevant to the inputs that your lookup table uses.
    
    For example, if the lookup table uses values from the input variables Age and GPA to determine a student’s eligibility for a discount on annual fees, add these input fields:
    
     
    | Input Field Type | FIELD Name |
    | --- | --- |
    | Number | Age |
    | Number | GPA |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)
    
    Note Make sure that the input field name matches the name of the input variable that’s used in the lookup table. You can specify field labels of your choice.
5. From the Build section, under Actions, drag **Decision Matrix Action** and place it under the input fields.
6. Select the action, and then under the Properties section:
    1. Enter a name, and if necessary, a label for the action.
    2. Under Matrix Input Parameters, enter the input variables to pass to the lookup table.
        
        For example:
        
         
        | Data Source | Filter Value |
        | --- | --- |
        | Age | Age |
        | GPA | GPA |
    3. Expand **Remote Properties**.
    4. For Matrix Name, select the lookup table that you want to call.
    5. Expand **Send/Response Transformations**.
    6. For Response JSON Path, enter a name for the response node in which you want to capture the results of the matrix.
        
        For example, matrixResult.
    7. For Response JSON node, enter the name of the Omniscript step to which you added the input fields for the matrix and the decision matrix action.
7. To test whether the Omniscript calls the lookup table successfully, click **Preview**.
8. Enter the values for the input fields in the relevant Omniscript step, and then run the Omniscript.
    
    ![Preview of Omniscript calling a decision matrix action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/omniscript_dm_action_preview.png)
9. To view the results of the decision matrix action, expand the step that contains the input fields and the lookup table action, and then under Action Debugger, expand **Response**.
    
    ![Action debugger for Omniscript preview.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/omniscript_dm_action_debugger.png)
    
    Here, matrixResult represents the Response JSON path that you specified. Based on the input values passed to the lookup table, the result returned is that the student is qualified for a discount (`"QualifiedForDiscount": true`).