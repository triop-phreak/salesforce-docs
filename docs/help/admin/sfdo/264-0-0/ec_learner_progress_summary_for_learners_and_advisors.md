---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d1aac1a67d47c510e866a6c0e15c7ca3ded5b9a269f58289c8b9e1d0bc2f8bf
title: Learner Progress Summary for Learners and Advisors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_learner_progress_summary_for_learners_and_advisors.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_learner_progress_summary_for_learners_and_advisors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64be290757325a0f9ce5d46e15e7b771ae7a83839016dfd779dcf0d298d9f856
description: Give your learners and advisors a snapshot of progress toward completing a learning program, including completion percentage, credits, and term details. Learners check their progress on your Experience Cloud site, and advisors review it from the learner's case record in Student Success. Set up your org and learner portal to make Learner Progress Summary available.
products:
  - Education
release: "264"
---
# Learner Progress Summary for Learners and Advisors

Give your learners and advisors a snapshot of progress toward completing a learning program, including completion percentage, credits, and term details. Learners check their progress on your Experience Cloud site, and advisors review it from the learner's case record in Student Success. Set up your org and learner portal to make Learner Progress Summary available.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

Use the Learner Progress Overview Flexcard to show Learner Progress Summary on your Experience site, so learners can get an overview of their academic progress. Learners can select the learning program and learner pathway to view the completion percentage, credits overview, enrollment, and term details. The Learner Progress Overview Flexcard also contains the Learner Progress component.

Advisors can use the dropdown under Learner Overview on the learner’s case record page to navigate between the learner’s profile and the academic highlights.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note The duration and duration unit of the learning outcome items related to your learning programs must be specified for the values to appear in the Credits Overview section.

## Set Up Learner Progress Summary

Configure your org so learners and advisors can use Learner Progress Summary to view the academic highlights.

 
| USER PERMISSIONS NEEDED |   |
| --- | --- |
| To set up your org: | Education Cloud Full Access |

Prerequisites:

- Academic Operations is enabled in your org. See [Set Up the Academic Operations App](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_academic_operations_app.htm&release=264.0.0&type=5 "Configure Academic Operations in Education Cloud to create academic courses and programs, define learning outcomes, manage academic schedules, and configure eligibility and policy rules.").

1. Enable access to the necessary objects:
    
    1. From Setup, in the Quick Find box, enter Sharing Settings, and then select it.
    2. Under Default Sharing Settings, click **Edit**.
    3. Provide these access permissions for these objects:
        
          
        | Object | Default Internal Access | Default External Access |
        | --- | --- | --- |
        | Academic Session | Public Read Only | Public Read Only |
        | Academic Term | Public Read Only | Public Read Only |
        | Academic Term Enrollment | Public Read Only | Public Read Only |
        | Academic Year | Public Read Only | Public Read Only |
        | Course Offering Participant Result | Public Read Only | Public Read Only |
        | Learning | Public Read Only | Public Read Only |
        | Learning Achievement | Public Read Only | Public Read Only |
2. Use sharing sets to provide access to these objects:
    - Course Offering Participant
    - Learner Pathway
    - Learner Program
    - Learner Program Requirement Progress
    - Learner Achievement
    - Learner Achievement Method
3. To provide access to learner portal users, assign the Education Cloud for Experience Cloud Access permission set.

## Add Learner Progress Summary to Your Learner Portal

Use Experience Builder to add the Learner Progress Overview Flexcard to your learner portal so learners can view their academic highlights.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52566e365">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52566e368">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d52566e365 ">To set up your Experience site with Learner Progress
              Summary:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d52566e368 ">
              <p>Education Cloud Full Access</p>
              <p>AND</p>
              <p>Create and Set Up Experiences</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Omnistudio User</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note To create an Experience Cloud site, first enable Digital Experiences for your org and register the domain. See [Enable Digital Experiences](https://help.salesforce.com/s/articleview?id=experience.networks_enable.htm). Also make sure that you're a member of the site, either as a Salesforce admin, or an Experience admin, publisher, or builder.

1. From Setup, in the Quick Find box, enter All Sites and select it.
2. Create or select a site.
3. Click the Page Properties icon, and select **\+ New Page**.
4. Create a page for Learner Progress Overview:
    1. Select **Standard Page**, and then choose a preferred layout for the page.
    2. Enter a name for the page. For example, My Progress.
    3. Enter the necessary details, and then click **Create**.
5. Add and configure the Learner Progress Overview Flexcard component:
    1. Click **Components**, and then drag the Flexcard component to your preferred location on the new page.
    2. On the Flexcard properties, select the name **EDULearnerProgressOverview** and save your changes.

SEE ALSO:

- [Set Up the Academic Operations App](https://help.salesforce.com/s/articleview?id=sfdo.ec_set_up_the_academic_operations_app.htm)
- [Create a Sharing Set for Experience Cloud Site Users](https://help.salesforce.com/s/articleview?id=platform.networks_setting_light_users.htm)
- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleview?id=platform.perm_sets_manage_assignments.htm)
- [Set Up an Education Portal](https://help.salesforce.com/s/articleview?id=sfdo.ec_set_up_an_education_portal.htm)