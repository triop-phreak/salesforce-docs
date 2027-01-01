---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db5db305416b9492797c5d17093c7e40b84c90338c1ee58436558fe4625042cd
title: "EDU Cloud: Assign Case Team Members for Academic Term GPA"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_edu_cloud_assign_case_team_members_for_academic_term_gpa.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_edu_cloud_assign_case_team_members_for_academic_term_gpa.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a4fc81174ad40dfdf34fa30f2674d8a40a173aec7a4ca2020f100288ff2dbaf
description: Automatically assign an academic probation advisor to learners whose GPA drops to a specified level.
products:
  - Education
release: "264"
---
# EDU Cloud: Assign Case Team Members for Academic Term GPA

Automatically assign an academic probation advisor to learners whose GPA drops to a specified level.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To assign a case team for academic term GPA: | Education Cloud Full Access |

- **[Before You Begin](https://help.salesforce.com/s/articleView?id=sfdo.ec_edu_cloud_assign_case_team_members_for_academic_term_gpa.htm&release=264.0.0&type=5)**  
    Set up a support process, and create predefined case teams to use with the EDU Cloud: Assign Case Team Members for Academic Term GPA flow.
- **[Update Flow Elements](https://help.salesforce.com/s/articleView?id=sfdo.ec_edu_cloud_assign_case_team_members_for_academic_term_gpa.htm&release=264.0.0&type=5)**  
    Add a case record type and predefined case teams to the EDU Cloud: Assign Case Team Members for Academic Term GPA flow.

## Before You Begin

Set up a support process, and create predefined case teams to use with the EDU Cloud: Assign Case Team Members for Academic Term GPA flow.

- Create a support process and record type to manage cases for assigning case teams to learners on academic probation. See [Before You Begin: Create a Support Process and Case Teams](https://help.salesforce.com/s/articleView?id=sfdo.ec_automate_case_creation_and_assignment.htm&release=264.0.0&type=5 "Use Education Cloud flow templates to automate case creation and resolution, and to assign support staff to students.").
- Make sure that you create predefined case teams that support students with last names that start with letters A–M and N–Z.

## Update Flow Elements

Add a case record type and predefined case teams to the EDU Cloud: Assign Case Team Members for Academic Term GPA flow.

### Add Case Record Type

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Open your copy of the EDU Cloud: Assign Case Team Members for Academic Term GPA flow.
3. Click **Get Student Case**, and then click **Edit Element**.
4. Click **Add Field** and select **RecordTypleId**.
5. In the Value field, enter the ID of the Case record type that you previously created. See [Find the ID of a record type](https://help.salesforce.com/s/articleview?id=000384487).
6. Click **Done**.

### Update Predefined Case Teams Elements

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note In the flow, Academic Case Team 1 is for a team that supports learners whose last name begins with the letters A-M. Academic Case Team 2 supports learners whose last name begins with the letters N-Z.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Open your copy of the EDU Cloud: Assign Case Team Members for Academic Term GPA flow.
3. Click **Get Academic Predefined Case Team 1**, and then click **Edit Element**.
4. For Filter Predefined Case Team Records, set your filtering conditions.
    
    1. Field: Enter Name.
    2. Operator: Select **Equals**.
    3. Value: Enter the name of the predefined case team that you want.
5. Click **Done**.
6. Repeat this process for the **Get Academic Predefined Case Team 2** element.