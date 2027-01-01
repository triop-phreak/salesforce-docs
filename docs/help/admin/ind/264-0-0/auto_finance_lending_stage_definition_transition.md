---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e72141214fa0c9df534b106a532b030acfa3bf87b75e9f6c60c3d384913f62cf
title: Create a Stage Definition and Add Stage Transitions for Vehicle and Asset Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_finance_lending_stage_definition_transition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_stage_definition_transition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 410a311277982612ee97720f879a03d24e43100f77222f2087a1f5a17524f78a
description: Create a stage definition that defines the rules for transition from one stage to another for a vehicle lending application. A transition is any change to the value in the Stage field on an Application Form Product. A defined set of transitions prevents the applicants from updating the stage to invalid values.
products:
  - Automotive
release: "264"
---
# Create a Stage Definition and Add Stage Transitions for Vehicle and Asset Lending

Create a stage definition that defines the rules for transition from one stage to another for a vehicle lending application. A transition is any change to the value in the Stage field on an Application Form Product. A defined set of transitions prevents the applicants from updating the stage to invalid values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44426e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44426e63 ">To create stage definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44426e63 ">Stage Management Design User permission set</td>

          </tr>
        </tbody>
      </table>

Enable Stage Management in your org.

1. From Setup, in the Quick Find box, enter Stage Management, and then select **Stage Definitions**.
2. Click **New**.
    1. Click **New** and click **Next**.
    2. Enter Automotive Lending Stage Management as the name of the stage definition.
    3. Select **Application Form Product** as the reference object.
    4. Select **Stage** as the reference object field.
    5. Enter a description.
    6. Save your changes.
3. In the Stage Management console, select the **Intake** stage, and then select **\+ Add Stage Transition**.
4. In Transition To, select **Submitted**.
5. Click **Add**.
6. Similarly, add the transitions for the stages listed in this table.
    
     
    | Stage | Transition To |
    | --- | --- |
    | Intake | Submitted |
    | Submitted | In Review, Need More Info, Auto Approved, Auto Rejected |
    | In Review | Need More Info, UW Approved, UW Rejected |
    | Need More Info | In Review |
    | Underwriter Approved | Customer Approved, Customer Rejected, In Review |
    | Underwriter Rejected | Contract Generation, In Review |
    | Auto Approved | Contract Generation, In Review |
    | Auto Rejected | Contract Generation, In Review |
    | Customer Approved | Contract Generation |
    | Customer Rejected | Contract Generation |
    | Contract Generation | Awaiting Signature |
    | Awaiting Signature | Signature Complete |
    | Signature Complete | Contract in Review |
    | Contract in Review | Book to Core, Signature Complete |
7. In the Stage Management console, select the **Intake** stage, and then select **Submitted**.
8. Click **Add Stage Transition Rules**.
9. Select **Add Step Definitions**, and then click **Add**.
10. Click **Add**.
11. Enter a name and a developer name.
12. Select **Autolaunched Flow** as the step type.
13. Select a flow definition name.
    
    Make sure your admin has created and activated an autolaunched flow that uses the apex action apex-AutomotiveLendingCDSUtil. For details, see [Create Digital Lending Stage Management Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_stage_management_autolaunched_flow.htm&type=5&language=en_US).
14. In Run As User, select **User**.
15. Click **Add**.
16. Similarly, add a transition rule for the transitions listed in the table above.
17. Save and publish the stage definition.
18. Add a stage definition assignment.
    1. From Setup, in the Quick Find box, enter Stage Management, and then select **Stage Definition Assignments**.
    2. Click **New**.
    3. Enter the name Automotive Lending Stage Management.
    4. Select **Application Form Product** as the reference object.
    5. Select Automotive Lending Stage Management as the stage definition.
    6. Save your changes.
    7. Open your record and click **Activate**.

To boost productivity of users, create a path on the Application Form Product record that automatically transitions across different stages. For details, see [Create a Path](https://help.salesforce.com/s/articleView?id=sales.path_create.htm&type=5&language=en_US).