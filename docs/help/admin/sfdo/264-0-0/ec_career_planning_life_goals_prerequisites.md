---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7eebc37e6ca88256120debf2cdb646489f21fdd3c8f0ddf2aeca3f1ee7567f4c
title: Career Planning and Life Goals Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_career_planning_life_goals_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_career_planning_life_goals_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4571d5ef3d4969bdeb531af5b5fcfc40e493ef28f9cbd02787714529e61e073e
description: Configure the org settings and picklist values that support career planning, life goals, assessments, competencies, and involvement groups.
products:
  - Education
release: "264"
---
# Career Planning and Life Goals Prerequisites

Configure the org settings and picklist values that support career planning, life goals, assessments, competencies, and involvement groups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d125265e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d125265e78 ">To set up your org for career planning and life goals components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d125265e78 ">
              <p>Education Cloud Full Access permission set</p>
              <p>AND</p>
              <p>Omnistudio Admin permission
                set</p>
              <p>AND</p>
              <p>Omni Studio Designer</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Omni Studio Runtime</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Enable Student Success. See [Set Up the Student Success App](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_student_success_app.htm&language=en_US).
2. Enable Discovery Framework. See [Set Up Common Features](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_common_features.htm&release=264.0.0&type=5 "Turn on features that support the capabilities your institution needs to streamline workflows, personalize engagement, and drive better outcomes.").
3. In Program and Benefit Management settings, enable the Allow users to access all benefit assignment and goal assignment records when the user has access to the benefit assignment and goal assignment's parent records setting. See Set Up Common Features That Extend Education Cloud. When this setting is enabled, the sharing setting of GoalAssignment is inherited from its parent record.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note You can follow a similar pattern for any data that’s not shareable using sharing rules.
4. Set up your org to manage student goals, skills, and involvement groups.
    1. From Setup, in the Quick Find box, enter Education Cloud, and then select **Set Up Education Cloud**.
    2. Turn on Set Up Student Goals.
5. Enable users to pause and complete the draft assessment at a later time.
    1. From Setup, in the Quick Find box, enter Discovery Framework, and then select **General Settings**.
    2. Turn on Save Assessment As Draft.
6. Enable access to required objects.
    1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
    2. Under Default Sharing Settings, click **Edit**.
    3. Modify access for objects as shown:
        
        | Object | Default Internal Access | Default External Access |
        | --- | --- | --- |
        | Omni process | Public Read Only | Private |
        | Assessment Question | Public Read Only | Public Read Only |
        | Involvement Group | Public Read Only | Public Read Only |
        | Competency | Public Read Only | Public Read Only |
    4. Save your changes.
7. Configure the page layout of the Goal Assignment object:
    1. From the object management settings for goal assignment, go to **Page Layouts**.
    2. Select an existing page layout or create a new one.
    3. Click **Fields**, and then drag **CustomGoalName** and **Category** to the Goal Assignment Detail section.
    4. Save your changes.