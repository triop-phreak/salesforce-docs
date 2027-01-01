---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a262b09ee2c497591e552fb91ca938fa50421ec9b8273123005e3439c2a959fc
title: Invoke an Expression Set in a Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/invoke_an_expression_set_in_a_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.invoke_an_expression_set_in_a_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd78cf978ab7e691d85ce89f003967110446b8741f996f16c40e98c49e9f385f
description: After an expression set version is activated, invoke the version in a flow to run the rules configured in the expression set and return the outcomes to the flow.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Invoke an Expression Set in a Flow

After an expression set version is activated, invoke the version in a flow to run the rules configured in the expression set and return the outcomes to the flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2710e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2710e69 ">To create a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2710e69 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2710e69 ">To invoke an expression set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2710e69 ">Rules Engine Runtime</td>

          </tr>
        </tbody>
      </table>

To call expression sets with context definitions from a flow, see [How to Use Business Rules Engine to Preapprove Health Cloud Care Requests](https://help.salesforce.com/s/articleView?id=ind.bre_hc_prior_auth.htm&release=264.0.0&type=5 "Configure and test the Business Rules Engine features by using a Health Cloud Prior Authorization of Care Requests scenario.").

To call an expression set with a Decision Explainer component from a flow, see [Example: Create a Flow to Run the Expression Set and Update the Record](https://help.salesforce.com/s/articleView?id=ind.invoke_es_from_flow.htm&release=264.0.0&type=5 "Create an input form to capture a contact’s step count and pass it to the expression set action. Configure the flow to update the contact record with the expression set’s output.").

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. In the New Flow window, select a flow type, and then click **Create**.
4. Click ![Add element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/flow_add_icon.png), and then select **Action**.
5. In the New Action window, complete these steps:
    1. In the category section, select **Expression Sets**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)
        
        Note The Expression Sets category is available in the New Action window only when your Salesforce org has an expression set with at least one active version.
    2. In the Action search bar, look for, and then select the expression set you want to run.
    3. Enter a label for the expression set you selected. The API name autopopulates from the label you enter.
    4. If needed, enter a description.
    5. In the Set Input Values section, enter values for the input variables defined in the expression set.
        
        Input variables from all the active versions of the expression set are shown. Enter values for all the variables. When the expression set runs, variables from only the active expression set version with the highest rank are considered.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)
        
        Note If the expression set uses a field alias as a variable, pass the Id field of the source object, to which the field alias belongs, as an input variable to the flow.
    6. In the Advanced section, if needed, enable manual assignment of variables. With manual assignment, you can map the expression set output to a new resource that the flow can use.
    7. Click **Done**.
6. Use other elements in the flow to decide how the outcomes returned by the decision matrix are stored or processed later.
7. Save and activate your flow.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)
    
    Note When a Flow is invoked using Batch management (for example, for processing 200 records), the calls to expression sets are automatically bulkified, which allows the execution of multiple inputs in a single request.