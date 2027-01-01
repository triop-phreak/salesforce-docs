---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b63240e217dd179755bdf37345658e32d6e8e362114037c3d18d334a6daf9d2c
title: "EDU Cloud: Assign Case Team for Failed Course Offering Participant"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_assign_case_team_for_failed_course_offering_participant.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_assign_case_team_for_failed_course_offering_participant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3729482f0fb78d503e235c0cd59ae653cb05f7dc058632d47a8499ff168f3335
description: Automatically assign an academic support team to a learner if they fail a course.
products:
  - Education
release: "264"
---
# EDU Cloud: Assign Case Team for Failed Course Offering Participant

Automatically assign an academic support team to a learner if they fail a course.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

- **[Before You Begin](https://help.salesforce.com/s/articleView?id=sfdo.ec_assign_case_team_for_failed_course_offering_participant.htm&release=264.0.0&type=5)**  
    Make sure you create a support process and record types to manage cases for learners who fail a course.
- **[Update Flow Elements](https://help.salesforce.com/s/articleView?id=sfdo.ec_assign_case_team_for_failed_course_offering_participant.htm&release=264.0.0&type=5)**  
    Configure the case record type and predefined case team elements for the flow that assigns a case team to a learner who fails a course offering.

## Before You Begin

Make sure you create a support process and record types to manage cases for learners who fail a course.

See [Before You Begin: Create a Support Process and Case Teams](https://help.salesforce.com/s/articleView?id=sfdo.ec_automate_case_creation_and_assignment.htm&release=264.0.0&type=5 "Use Education Cloud flow templates to automate case creation and resolution, and to assign support staff to students.").

## Update Flow Elements

Configure the case record type and predefined case team elements for the flow that assigns a case team to a learner who fails a course offering.

### Add Case Record Type

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Open your copy of the EDU Cloud: Assign Case Team for Failed Course Offering Participant flow.
3. Click **Get Student Case**, and then click **Edit Element**.
4. Click **Add Field** and select **RecordTypleId**.
5. In the Value field, enter the ID of the Case record type that you previously created. See [Find the ID of a record type](https://help.salesforce.com/s/articleview?id=000384487).
6. Click **Done**.

### Update Predefined Case Team Elements

1. Click **Get Academic Predefined Case Team 1**, and then click **Edit Element**.
2. For Filter Predefined Case Team Records, set your filtering conditions.
    
    1. Field: Enter Name.
    2. Operator: Select **Equals**.
    3. Value: Enter the name of the predefined case team that you want.
3. Click **Done**.
4. Repeat this process for the **Get Academic Predefined Case Team 2** element.