---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52995fc325d0d001c8c08397092040898c8c21f91e2281580c64890b82fe84cd
title: Automate Case Creation and Assignment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_automate_case_creation_and_assignment.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_automate_case_creation_and_assignment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b6c7bfe5661d58110379e3f7299a2caf012221faea447ecb15516ecfae60f15
description: Use Education Cloud flow templates to automate case creation and resolution, and to assign support staff to students.
products:
  - Education
release: "264"
---
# Automate Case Creation and Assignment

Use Education Cloud flow templates to automate case creation and resolution, and to assign support staff to students.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To automate case creation and assignment: | Education Cloud Full Access |

Educational institutions provide support to learners in many areas, including financial aid, academic advising, and disability services. Automating processes helps your institution to make sure that learners get the support they need in a more timely manner. Use the flow templates in Education Cloud to automate cases and the assignment of success teams to learners.

- **[Education Cloud Flow Templates](https://help.salesforce.com/s/articleView?id=sfdo.ec_automate_case_creation_and_assignment.htm&release=264.0.0&type=5)**  
    Education Cloud gives you flow templates that you can customize to create and resolve cases based on specific criteria, and assign support staff to students.
- **[Before You Begin: Create a Support Process and Case Teams](https://help.salesforce.com/s/articleView?id=sfdo.ec_automate_case_creation_and_assignment.htm&release=264.0.0&type=5)**  
    Before you use these flows, create a support process and a case record type to manage your support cases.
- **[Use Flows to Create Cases and Assign Success Teams](https://help.salesforce.com/s/articleView?id=sfdo.ec_automate_case_creation_and_assignment.htm&release=264.0.0&type=5)**  
    Education Cloud provides flow templates that you can customize for managing cases and assigning success teams.

## Education Cloud Flow Templates

Education Cloud gives you flow templates that you can customize to create and resolve cases based on specific criteria, and assign support staff to students.

 
| Flow | What it Does |
| --- | --- |
| EDU Cloud: Assign Case Team for Failed Course Offering Participant | Assigns a success team to a student if they fail a class. |
| EDU Cloud: Assign Case Team for Learner Program Major Enrollment | Assigns an advisor and advising team to a learner when the learner declares a major. The flow removes the assignments if the learner abandons their major. |
| EDU Cloud: Assign Case Team Members for Academic Term GPA | Assigns an academic probation advisor to a learner when their GPA falls below 2.5. The flow removes the assignment if the learner improves their GPA to above 2.5 for the next academic term. |
| EDU Cloud: Assign Case Team to Student Athlete | Assigns a learner to an academic support team that specializes in student athletes. |
| EDU Cloud: Assign Case Teams for Veterans and International Students | Assigns a learner to an academic support team that specializes in military veterans or international students. |
| EDU Cloud: Close Case for Canceled or Denied Application | Automatically closes an open application case if the application is canceled or denied. |
| EDU Cloud: Close Related Cases for Term | Creates a case when a learner enrolls in an academic term. |
| EDU Cloud: Combine Case Team Collections Without Record Duplications | Prevents duplication of case teams. |
| EDU Cloud: Create Grade Alert | Creates an alert if a learner's grade falls below a C. The flow also creates a task for the case team member if a learner has a failing grade. |
| EDU Cloud: Create Related Case for New Individual Application | Creates a case when a person submits a new application. |

## Before You Begin: Create a Support Process and Case Teams

Before you use these flows, create a support process and a case record type to manage your support cases.

### Create a Support Process

Be sure to build a process for handling your support cases. For instructions, see [Create a Process for Managing Support Cases](https://trailhead.salesforce.com/content/learn/projects/create-a-process-for-managing-support-cases) in Trailhead.

### Create a Case Record Type

For your support process, create a record type on the case object that's related to the support that you're providing. For instructions, see [Create Record Types](https://trailhead.salesforce.com/content/learn/projects/create-a-process-for-managing-support-cases/support-cases-record-types) in Trailhead.

### Create Case Team Roles

Each person on a case team has a specific role. Create case team roles for people who support your cases, such as Admissions Advisor and Financial Advisor.

1. From Setup, in the Quick Find box, enter Case Team, and then select **Case Team Roles**.
2. Click **New**.
3. Enter the name for the new member role.
4. Select the case access that you want the role to have.
5. Save your changes.

### Create Predefined Case Teams

After you create their roles, create predefined case teams for specific groups or teams that support students in your institution. You can create a predefined team to support international applicants, another team for specific colleges, or separate teams for each academic level.

1. From Setup, in the Quick Find box, enter Case Team, and then select **Predefined Case Teams**.
2. Click **New**.
3. Enter a team name. For example, Undergraduate Application.
4. Add team members and select their member roles.
5. Save your changes.

## Use Flows to Create Cases and Assign Success Teams

Education Cloud provides flow templates that you can customize for managing cases and assigning success teams.

Educational institutions have many people and teams who help learners with different aspects of their journey. However you organize your support staff, you can make sure that the individual cases reach the right teams.

Because they're templates, you must make a copy of the flows that you want to customize. To make a copy of a flow:

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Choose an EDU Cloud flow.
3. Click **Save As**.
4. Enter a label, API name, and optional description for your flow.

After you make a copy of the flow, you must perform additional setup tasks and activate the flow.

See Also:

- [Configure Education Flows](https://help.salesforce.com/s/articleView?id=sfdo.ec_configure_education_flows.htm&release=264.0.0&type=5 "Update flow elements to create and assign cases in your institution.")
- [Activate or Deactivate a Flow](https://help.salesforce.com/s/articleview?id=platform.flow_distribute_activate.htm&type=5)