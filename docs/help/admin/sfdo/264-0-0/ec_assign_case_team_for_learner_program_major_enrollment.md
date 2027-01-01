---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f75aaa1f9f9d33a73a29f9f75e9d09abf87f47759d4ce729c6f8a81caa6366d8
title: "EDU Cloud: Assign Case Team for Learner Program Major Enrollment"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_assign_case_team_for_learner_program_major_enrollment.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_assign_case_team_for_learner_program_major_enrollment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09977d351c265c43c343fc1e8765409629874fafb611e45279132514936bd05d
description: Automatically assign an academic advisor to learners when they declare a major field of study.
products:
  - Education
release: "264"
---
# EDU Cloud: Assign Case Team for Learner Program Major Enrollment

Automatically assign an academic advisor to learners when they declare a major field of study.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To assign a case team for major enrollment: | Education Cloud Full Access |

- **[Before You Begin](https://help.salesforce.com/s/articleView?id=sfdo.ec_assign_case_team_for_learner_program_major_enrollment.htm&release=264.0.0&type=5)**  
    Set up a support process, identify case team roles, and create learning program plans that you need to assign academic advisors to learners.
- **[Update Flow Elements](https://help.salesforce.com/s/articleView?id=sfdo.ec_assign_case_team_for_learner_program_major_enrollment.htm&release=264.0.0&type=5)**  
    Add a case record type, learning program plans, and predefined case teams to your flow.

## Before You Begin

Set up a support process, identify case team roles, and create learning program plans that you need to assign academic advisors to learners.

- Create a case support process and a case record type for managing learner program major enrollment cases. See [Before You Begin: Create a Support Process and Case Teams](https://help.salesforce.com/s/articleView?id=sfdo.ec_automate_case_creation_and_assignment.htm&release=264.0.0&type=5 "Use Education Cloud flow templates to automate case creation and resolution, and to assign support staff to students.").
- Create case team roles for Primary Advisor and Advisor. See [Create Case Team Roles](https://help.salesforce.com/s/articleView?id=sfdo.ec_automate_case_creation_and_assignment.htm&release=264.0.0&type=5 "Use Education Cloud flow templates to automate case creation and resolution, and to assign support staff to students.").
- Create learning program plans for the major fields of study in your institution.
    
    1. From the App Launcher, search for and select **Learning Program Plans**.
    2. Click **New**.
    3. In the Name field, enter a name for the learning program plan that includes "Major." For example, English Major.
    4. Select the Learning Program that's related to this learning program plan.
    5. Enter any other desired information and save your changes.

## Update Flow Elements

Add a case record type, learning program plans, and predefined case teams to your flow.

### Add Case Record Type

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Open your copy of the EDU Cloud: Assign Case Team for Learner Program Major Enrollment flow.
3. Click **Get Student Case**, and then click **Edit Element**.
4. Click **Add Field** and select **RecordTypleId**.
5. In the Value field, find and select the case record type that you previously created. See [Find the ID of a record type](https://help.salesforce.com/s/articleview?id=000384487).
6. Click **Done**.

### Edit Learning Program Plan Decision Elements

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_tip.png)

Tip Create a decision table in Business Rules Engine (BRE) and add an action element to the flow to call BRE. See [Decision Table](https://help.salesforce.com/s/articleview?id=ind.concept_decision_table.htm&type=5).

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Open your copy of the EDU Cloud: Assign Case Team for Learner Program Major Enrollment flow.
3. Click **Is Learning Program Plan for an English Major?**, and then click **Edit Element**.
4. Update the Outcome API Name and Value fields to reflect the learning program plans that you previously created.
5. Click **Done**.
6. Repeat this process for the other **Is Learning Program Plan for an English Major?** element.

### Update Get Primary Advisor Element

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Open your copy of the EDU Cloud: Assign Case Team for Learner Program Major Enrollment flow.
3. Click **Get Primary Advisor**, and then click **Edit Element**.
4. For Filter User Records, set your filtering conditions.
    
    1. Field: Enter Name.
    2. Operator: Select **Equals**.
    3. Value: Enter the name of the primary advisor.
5. Click **Done**.
6. Repeat this process for each **Get Primary Advisor** element.

### Update Get Advising Team Element

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Open your copy of the EDU Cloud: Assign Case Team for Learner Program Major Enrollment flow.
3. Click **Get Advising Team**, and then click **Edit Element**.
4. For Filter Predefined Case Team Records, set your filtering conditions.
    
    1. Field: Enter Name.
    2. Operator: Select **Equals**.
    3. Value: Enter the name of the predefined case team that you want.
5. Click **Done**.
6. Repeat this process for each **Get Advising Team** element.