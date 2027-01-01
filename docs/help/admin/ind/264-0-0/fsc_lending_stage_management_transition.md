---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1197412168862349361be668552fbdaa0e25f0b8edb6100ed885f03cca71b5fa
title: Set Up Stage Transitions for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_stage_management_transition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_stage_management_transition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ade07f1759ffe1f6daaea450204006439644fb958ad8617b4a62b0ac7873c317
description: Activate the Digital Lending Stage Management stage definition. Stage transitions specify the criteria and conditions to facilitate the transition between the business process stages. Use stage transition to configure the movement from one stage to another.
products:
  - Financial Services
release: "264"
---
# Set Up Stage Transitions for Digital Origination for Lending

Activate the Digital Lending Stage Management stage definition. Stage transitions specify the criteria and conditions to facilitate the transition between the business process stages. Use stage transition to configure the movement from one stage to another.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d204584e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d204584e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d204584e69 ">
              <p style="margin-bottom:0;">Digital Lending permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d204584e69 ">To configure Stage Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d204584e69 ">Stage Management Design User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d204584e69 ">To run Stage Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d204584e69 ">Stage Management Design User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d204584e69 ">To configure Compliant Data Sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d204584e69 ">Configure Compliant Data Sharing</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d204584e69 ">To run Compliant Data Sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d204584e69 ">Use Compliant Data Sharing</td>

          </tr>
        </tbody>
      </table>

In this example, define the valid transitions for the personal loan application, such as from Intake to Submitted and from In Review to Underwriter Approved. After each transition, the autolaunched flow updates Compliant Data Sharing records to manage agent and underwriter visibility.

1. Create stage transitions.
    1. From Setup, in the Quick Find box, enter Stage Management , and then select **Stage Management**.
    2. Select the stage definition that you created.
    3. In the Stage Management console, select the **Intake** stage, and then select **\+ Add Stage Transition**.
    4. In Transition To, select **Submitted**.
    5. Click **Add**.
    6. Similarly, add the transitions for the stages listed in this table.
        
         
        | Stage | Transition To |
        | --- | --- |
        | Intake | Submitted, Auto Rejected |
        | Submitted | In Review, Need More Info, Auto Approved, Auto Rejected |
        | In Review | Need More Info, UW Approved, UW Rejected |
        | UW Approved | Customer Approved, Customer Rejected |
        | Auto Approve | Customer Approved, Customer Rejected, Contract Generation |
        | Customer Approved | Contract Generation |
        | Contract Generation | Signature Complete |
2. Add transition rules.
    1. In the Stage Management console, select the **Intake** stage, and then select **Submitted**.
    2. Click **Add Stage Transition Rules**.
    3. Select **Add Step Definitions**, and then click **Add**.
    4. Click **Add**.
    5. Enter a name and a developer name.
    6. Select **AutoLaunched Flow** as the step type.
    7. Select **Digital Lending Stage Management** as the flow definition name.
    8. In Run As User, select **Admin User**.
    9. Click **Add**.
    10. Similarly, add a transition rule for the transitions listed in the table.
3. Save and activate the Digital Lending Stage Management transitions.