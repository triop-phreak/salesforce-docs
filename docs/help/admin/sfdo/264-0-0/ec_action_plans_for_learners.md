---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27a5cc1c6bac215b8cf50e3fe9e7f8d8e951b86d27dc89319679a3204ea37747
title: Action Plans for Learners
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_action_plans_for_learners.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_action_plans_for_learners.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c2aad711bade1db1603f2815cf663c57650fdc57866d75b3644d3aa0316bc7e
description: Advisors can create reusable action plan templates for learners to use in Action Center and assign plans from a learner’s case. Learners can use templates that apply to their contact, open case, or support program, and add tasks when permitted.
products:
  - Education
release: "264"
---
# Action Plans for Learners

Advisors can create reusable action plan templates for learners to use in Action Center and assign plans from a learner’s case. Learners can use templates that apply to their contact, open case, or support program, and add tasks when permitted.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

Use the action plan templates in Education Cloud to efficiently create action plans that contain common or frequently used tasks. As an advisor, you can create action plan templates that are shown on the Action Center component of the learner portal. In Action Center, learners can use the templates available to them to create action plans for themselves. If permitted, learners can also add tasks to an action plan that’s created from an action plan template.

On the Action Plans tab on a learner’s case record page, an advisor can:

- View the action plans assigned to the learner
- Assign new action plans to the learner

The target object of an action plan template can be contact, case, or program. The action plan template assignment object relates the template to a specific case record type or program record. Therefore, a learner can view the applicable action plan templates in Action Center only if:

- The action plan template is assigned to the learner's contact
- The learner has an open case of the specified case record type
- The learner is enrolled in the specified support program

You can also add an action plan template to a care plan template to easily assign and manage the tasks for a care plan. See [Create Tasks for Care Plans with Action Plan Templates](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_care_plans_create_tasks.htm&language=en_US).

Education Cloud includes these flows that automate the processes on action plans:

  
| RESOURCE API NAME | TYPE | DESCRIPTION |
| --- | --- | --- |
| UpdateActnPlnStsOfTsk | Flow | Updates the action plan status of a task. |
| UpdateActnPlnStsOfDci | Flow | Updates the action plan status of a document checklist item. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note If the case participant associated with a care plan is changed, the assignee target field for the tasks associated with the care plan isn’t automatically updated.

SEE ALSO:

- [Action Plans](https://help.salesforce.com/s/articleview?id=ind.fsc_action_plans.htm)
- [Set Up Your Org for Student Success Components](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_your_org_for_student_success_components.htm&release=264.0.0&type=5 "Configure your org to allow learners to view information and interact with student success components on your learner portal.")
- [Set Up Your Learner Portal with Student Success Components](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_your_learner_portal_with_student_success_components.htm&release=264.0.0&type=5 "Use Experience Builder to add student success components to your learner portal, and then configure them.")

- **[Create an Action Plan Template](https://help.salesforce.com/s/articleView?id=sfdo.ec_action_plans_for_learners.htm&release=264.0.0&type=5)**  
    Create an action plan template to enable the learners to conveniently create action plans.
- **[Create an Action Plan Template Assignment](https://help.salesforce.com/s/articleView?id=sfdo.ec_action_plans_for_learners.htm&release=264.0.0&type=5)**  
    Associate your action plan template with a specific support program or case record type.
- **[Add Tasks to an Action Plan Template](https://help.salesforce.com/s/articleView?id=sfdo.ec_action_plans_for_learners.htm&release=264.0.0&type=5)**  
    Add the relevant tasks to your action plan template to enable the learners to conveniently create action plans.

## Create an Action Plan Template

Create an action plan template to enable the learners to conveniently create action plans.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To create an action plan template: | Education Cloud Full Access |

1. From the App Launcher, find and select **Action Plan Templates**.
2. Click **New**.
3. Enter a name for the action plan template.
4. To enable learners to add tasks to the action plan, select **Let users add items to action plans**.
5. From Action Plan Type, select **Industries**.
6. From Target Object, select **Case** or **Program Enrollment**, as required.
7. To show the template on the learner portal, select **Show on Learner Portal**.
8. Provide other relevant details and save your changes.

Next, create an action plan template assignment to associate your action plan template with a specific support program or case record type.

## Create an Action Plan Template Assignment

Associate your action plan template with a specific support program or case record type.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To create an action plan template assignment: | Education Cloud Full Access |

1. From the App Launcher, find and select **Action Plan Template Assignments**.
2. Click **New**.
3. Select **Program** or **Case** as the associated object for your action plan template.
4. For Program, specify the program record. For Case, under Associated Record Type, select **Case**, and then select the case record type.
5. Select your action plan template version.
6. Save your changes.

## Add Tasks to an Action Plan Template

Add the relevant tasks to your action plan template to enable the learners to conveniently create action plans.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To add a task to an action plan template: | Education Cloud Full Access |

1. From the App Launcher, find and select **Action Plan Templates**.
2. Select the template, and click **New Task**.
3. Enter the subject, priority, and days.
4. To make this task a mandatory task, select **Required**.
5. Assign the task to a specific user, or choose **Assignee Target** to automatically assign the task to a user associated with the template’s target case or program.
6. Provide other relevant details and save your changes.
7. Similarly, add more tasks.
8. To make the template available to the learners, click **Publish Template**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note You can’t edit or delete an action plan template after it’s published. However, the template can be deactivated.