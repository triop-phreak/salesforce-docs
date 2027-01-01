---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: baf45be162a705b0ddff4687a35707825006264143ad61b07ef4c4e2661110e8
title: Create Assessment Questions for Pulse Checks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_assessment_questions_for_pulse_checks.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_assessment_questions_for_pulse_checks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36bbf37d55041ba09a82c3f52afdd09a465895b838e167108e8785b75154a24b
description: Set up the questions that learners answer in a pulse check, and score their responses so advisors can track learner sentiment over time. Build the assessment as an Omniscript, share it with portal users, and use a decision matrix and flow to calculate response scores.
products:
  - Education
release: "264"
---
# Create Assessment Questions for Pulse Checks

Set up the questions that learners answer in a pulse check, and score their responses so advisors can track learner sentiment over time. Build the assessment as an Omniscript, share it with portal users, and use a decision matrix and flow to calculate response scores.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d137711e81">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d137711e84">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d137711e81 ">To set up Pulse Checks:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d137711e84 ">
              <p style="margin-bottom:0;">Education Cloud Full Access</p>
            </td>

          </tr>
        </tbody>
      </table>

## Create Assessments for Pulse Checks

Create assessments as needed.

1. Create an Omniscript form and add your assessment questions. See [Create an Assessment with Discovery Framework](https://help.salesforce.com/s/articleview?id=ind.create_an_assessment_with_discovery_framework.htm).
2. Click **Build Omniscript**.
3. Select **Pulse Check** as the usage type, and then save your changes.
4. In Omnistudio Designer, click the Save Responses remote action element to select it.
5. In Remote Action Properties, expand Messaging Framework, and then select **PubSub**.
6. Enter assessmentId as the key.
7. Enter %assessmentId% as the value.
8. Save your changes.
9. Preview and activate the form.

## Create an Omniprocess Sharing Rule

Create a sharing rule to provide access to the Omniprocess.

1. From Setup, in the Quick Find box, enter Sharing Settings and select it.
2. In the Sharing Rules related list for Omniprocesses, click **New**.
3. Enter a name and label for the rule.
4. Under Select your rule type, select **Based on criteria**.
5. Add the criteria as shown in this table:
    
      
    | Field | Operator | Value |
    | --- | --- | --- |
    | Designer Customization Type | equals | Discovery Framework |
    | Discovery Framework Usage Type | equals | Pulse Check |
    | Type | equals | YourOmniScriptType |
    | Sub Type | equals | YourOmniScriptSubType |
6. Under Select the users to share with, select **Public Groups of All Customer Portal Users**.
7. Under Select the level of access for the users, select **Read Only**.
8. Save your changes.

## Configure a Decision Matrix for Pulse Check Scores

Configure a standard decision matrix to calculate the response values scores for the submitted pulse checks.

For steps to create a decision matrix, see [Create Standard Decision Matrices](https://help.salesforce.com/s/articleview?id=ind.create_standard_decision_matrices_0.htm).

1. Create a standard decision matrix with these settings:
    
      
    | Column Header | Header Type | Data Type |
    | --- | --- | --- |
    | Question | Input | Text |
    | Option | Input | Text |
    | ResponseValueScore | Output | Number |
2. Populate the decision matrix with the questions and options from your pulse check assessment, and enter an appropriate response value score for each option.
    
      
    | Question | Option | ResponseValueScore |
    | --- | --- | --- |
    | How do you feel today? | Not so good | 0 |
    | How do you feel today? | Fine | 1 |
    | How do you feel today? | Good | 2 |
    | Are you excited about next week’s class? | Not looking forward to it | 0 |
    | Are you excited about next week’s class? | Maybe/A little excited | 1 |
    | Are you excited about next week’s class? | Yes, can’t wait! | 2 |
    
    You can also create a decision matrix for multiple assessments.

## Create a Flow for Pulse Checks

Use the Update Assessment Question Response Score flow template to create a record triggered flow, and then activate the flow.

When a pulse check response is submitted, the response value score field for the related assessment question response record is updated. The response score values are used to plot the score graph for the learner's pulse check.

See [Configure and Clone the Flows to Evaluate Assessment Scores](https://help.salesforce.com/s/articleview?id=ind.hc_admin_assessments_configure_assessment_score_flow.htm).