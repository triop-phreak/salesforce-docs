---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd6a18dbe502d2c54c91743733dc5fa56b291d5e0ea80ee5c8252a5c19538a3f
title: Build Custom Claim Validation and Calculation Processes with Flow and Expression Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shipdebit_bre_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shipdebit_bre_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8ed4dc86fdc1c4c843e5e044432a3bbb56c19205137386afcad762e48e4c5b2
description: Customize the Validate and Calculate Rebate Claim and Claim Aggregate expression set template and invoke it in a flow to validate ship and debit claims.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Build Custom Claim Validation and Calculation Processes with Flow and Expression Sets

Customize the Validate and Calculate Rebate Claim and Claim Aggregate expression set template and invoke it in a flow to validate ship and debit claims.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Ship and Debit Process Management enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44513e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44513e63 ">To create a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44513e63 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44513e63 ">To invoke an expression set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44513e63 ">Rules Engine Runtime</td>

          </tr>
        </tbody>
      </table>

1. Create an expression set to define rules to validate a ship and debit claim by using the Validate and Calculate Rebate Claim and Claim Aggregate expression set template.
    1. Save the Validate and Calculate Rebate Claim and Claim Aggregate expression set template as an expression set to directly use it or to customize it.
        
        See [Build Your Expression Set Using Template](https://help.salesforce.com/s/articleView?id=ind.build_your_expression_set_using_templates.htm&type=5&language=en_US).
    2. Open the expression set version in the expression set builder.
    3. Modify the expression set version to validate a ship and debit claim based on your business needs and add the appropriate resources and step elements.
        
        See [Step Elements in Expression Sets](https://help.salesforce.com/s/articleView?id=ind.step_elements_in_expression_sets.htm&type=5&language=en_US).
        
        If you created explainability message templates, add the templates to your expression set steps. See [Decision Explainer for Expression Sets](https://help.salesforce.com/s/articleView?id=ind.decision_explainer.htm&type=5&language=en_US).
    4. Simulate your expression set with test values to ensure it’s working as expected.
        
        The expression set returns a processing status message but doesn't update the rebate claim status. The flow that calls the expression set updates the rebate claim status based on this message.
    5. Save your work and activate the expression set version.
2. Create a flow that invokes the expression set template.
    1. Create a flow in Flow Builder.
        
        For example, create a record-triggered flow that triggers after a Rebate Claim record is created or updated with the In Review processing status and the Ship and Debit claim type.
    2. To pass the details of a specific rebate claim in the flow, add an action element that calls the Fetch Rebate Claim Details invocable action, and specify its resources.
    3. Add an action element that invokes the expression set that you created, and specify its resources.
        
        See [Invoke an Expression Set in a Flow](https://help.salesforce.com/s/articleView?id=ind.invoke_an_expression_set_in_a_flow.htm&type=5&language=en_US).
        
        The expression set returns the processing status message, which the flow uses to update the rebate claim status.
    4. Add elements in the flow to process the claim further or to determine how the output from the expression set version is returned or processed.
    5. Save and activate your flow.