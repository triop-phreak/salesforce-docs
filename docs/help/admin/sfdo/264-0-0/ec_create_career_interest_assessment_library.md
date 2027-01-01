---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28fc77a8522b1162118211f8f355795f335ae653967ca009c5927c30305a7674
title: Create a Career and Interest Assessment Library
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_career_interest_assessment_library.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_career_interest_assessment_library.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66caa9e30856ba1c05734301ea51bc5bea99a7b7e06cea01b01c03d44881fb7c
description: Give your students career and interest assessments that reveal their interests and strengths. Build each assessment as an Omniscript form from Career and Life Goals assessment questions, and then share it with portal users. Advisors use the results to recommend goals and involvement groups that fit each student.
products:
  - Education
release: "264"
---
# Create a Career and Interest Assessment Library

Give your students career and interest assessments that reveal their interests and strengths. Build each assessment as an Omniscript form from Career and Life Goals assessment questions, and then share it with portal users. Advisors use the results to recommend goals and involvement groups that fit each student.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d138298e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d138298e78 ">To create assessments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d138298e78 ">
              <p>Education Cloud Full Access permission set</p>
              <p>AND</p>
              <p>OmniStudio Admin permission set</p>
              <p>AND</p>
              <p>OmniStudio Designer</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio Runtime</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, [Set Up Your Org for Career Planning and Life Goals](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_org_for_career_planning_and_life_goals.htm&language=en_US).

## Create Assessment Questions

Create assessment questions to understand the learner's requirements and determine how best to support them. See [Create an Intake Assessment Question](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_an_intake_assessment_question.htm&language=en_US).

## Create an Omniscript Assessment Form

Create an Omniscript assessment form for career and interest assessments.

1. From the App Launcher, find and select **Assessment Questions**.
2. Click **Select Questions**.
3. Select **Career And Life Goals** as the Discovery Framework usage type.
4. On the Create Form page, under OmniScript Details, enter a name.
5. Select the language.
6. Enter a type and subtype. The type and subtype are used to specify the criteria when you create sharing rules for Omniprocess.
7. Under New Omniscript, click the **Edit step** icon and enter a name for the step. Add more steps if necessary.
8. To find questions, use the search field and filters, and then drag selected questions to the appropriate step.

## Build the Omniscript

1. Click **Build OmniScript**.
2. On the Build tab, drag **Navigate Action** to the list of Omniscript elements.
3. Configure the navigate action for the Assessment object. See [Open Other Pages from Omniscripts with the Navigate Action](https://help.salesforce.com/s/articleView?id=xcloud.os_navigate_action_12710.htm&language=en_US).
4. Click **Activate Version** and then click **Done**.

## Create a Sharing Rule

Create a sharing rule to enable access to the Omni Process.

1. From Setup, in the Quick Find box, find and select **Sharing Settings** under Security.
2. In the Sharing Rules related list for Omni Process, click **New**.
3. Enter a label and name for the rule.
4. Under Select your rule type, select **Based on criteria**.
5. Under Select which records to be shared, add the criteria as shown:
    
      
    | Field | Operator | Value |
    | --- | --- | --- |
    | Designer Customization Type | equals | Discovery Framework |
    | Type | equals | YourOmniscriptType |
    | Sub Type | equals | YourOmniscriptSubTypeUnder |
6. Select the users to share with, select **Public Groups of All Customer Portal Users**.
7. Under Select the level of access for the users, select **Read Only**.
8. Save your changes.

## Enable Apex Class Access

Provide access to the required apex class to run Omniscripts.

1. From Setup, in the Quick Find box, enter `Profiles`, and then select **Profiles** under Users.
2. From the list of profiles, click **Customer Community Plus User**.
3. Under Enabled Apex Class Access, click **Edit**.
4. Under Available Apex Class, select **BusinessProcessDisplayController** and click **Add**.
5. Save your changes.