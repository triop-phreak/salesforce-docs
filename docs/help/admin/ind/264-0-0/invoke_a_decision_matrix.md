---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac2dab3cd2777ffc62db7e209ce3e0a9032f430640eed3ef11df12432d0ba3aa
title: Invoke a Decision Matrix in a Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/invoke_a_decision_matrix.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.invoke_a_decision_matrix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f51867e7a2fba5d2eb92a24b3ce7827b511fd0f1dbd030831fae48184162519
description: After a decision matrix is activated, invoke the decision matrix in a flow to provide outcomes and use the outcomes in the flow.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Invoke a Decision Matrix in a Flow

After a decision matrix is activated, invoke the decision matrix in a flow to provide outcomes and use the outcomes in the flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23154e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23154e69 ">To create a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23154e69 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23154e69 ">To invoke a decision matrix:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23154e69 ">Rule Engine Runtime</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. In the New Flow window, select a flow type, and then click **Create**.
4. Click ![Add element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/flow_add_icon.png), and then select **Action**.
5. In the New Action window, complete these steps:
    1. In the category section, select **Decision Matrices**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)
        
        Note The Decision Matrices category is available in the New Action window only when your Salesforce org has a decision matrix with at least one active version.
    2. In the Action field, look for, and then select the decision matrix you want to run.
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_tip.png)
        
        Tip When you invoke a decision matrix, the matrix version that’s active at the invocation time is considered. If multiple matrix versions are active at the same time, the version with the highest rank is considered. For example, when a matrix has active versions with ranks 1, 2, 3, and 4, the version with rank 4 is considered.
    3. Enter a label for the decision matrix you selected.
        
        The API name autopopulates from the label you enter.
    4. If needed, enter a description.
    5. In the Set Input Values section, enter values for the input variables defined in the decision matrix.
    6. In the Advanced section, if needed, enable manual assignment for output variables.
        
        With manual assignment, you can map the decision matrix output to a new resource that the flow can use.
    7. Click **Done**.
6. Use other elements in the flow to decide how the outcomes returned by the decision matrix are stored or processed later.
7. Save and activate your flow.