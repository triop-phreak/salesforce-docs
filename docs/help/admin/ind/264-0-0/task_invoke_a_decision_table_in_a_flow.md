---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb363f35db2d69979fefb9457f812a82edf96931100d137453af4d50be0433db
title: Invoke a Decision Table in a Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/task_invoke_a_decision_table_in_a_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.task_invoke_a_decision_table_in_a_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb2da5c5de80df54227165c4ab5d79684c51a632b12da574934f93706059e61a
description: After a decision table is activated, invoke the decision table from a flow to get and use the output in the flow.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Invoke a Decision Table in a Flow

After a decision table is activated, invoke the decision table from a flow to get and use the output in the flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22934e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22934e69 ">To create a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22934e69 ">Manage Flows</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22934e69 ">To create and activate a decision table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22934e69 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22934e69 ">To invoke a decision table in a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22934e69 ">
              <p>Rule
                Engine Runtime </p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;"> Run Engine Designer</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. In the New Flow window, select a flow type, and then click **Create**.
4. In the flow builder, click ![Add element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/flow_add_icon.png) under the step for invoking the decision table.
5. Select **Action**.
6. In the New Action window, in the Category section, select **Decision Table**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)
    
    Note The Decision Table category is available only when your Salesforce org has at least one active decision table.
7. In the Action field, search for and select the decision table that’s suffixed with \_Default.
8. In the New Action window:
    1. Enter a label for the Decision Table action.
        
        The API Name autopopulates from the label. For example, if the label you enter is Find Student Discount Eligibility, the autofilled API Name is Find\_Student\_Discount\_Eligibility. If necessary, you can modify the API Name.
    2. Enter a description.
    3. Include the input fields that you want to provide values for.
        
        ![Image showing the New Action window in a flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/invoke_dt_from_flow.png)
    4. For each decision table field that’s included in the action, provide values to evaluate.
    5. Click **Done**.
9. Specify how to pass the input values to the action and how to process the decision table’s output values further in the flow.
10. Save your flow.
11. To verify that the flow works as expected, run the flow.
12. Activate the flow.