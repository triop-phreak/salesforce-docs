---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d84ea192a41f8779883cbcc584db6e4712eb4d672dad27d9346469b1024ffd8
title: Learning Program Plan Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_manage_learning_program_plans.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_manage_learning_program_plans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28669bff5a8e0c0871658794728b4ea6e1226a68005e27312c92781fabaaf0f2
description: After you create a learning program, use Program Plan Builder to organize the program's specific elements, such as required and elective courses.
products:
  - Education
release: "264"
---
# Learning Program Plan Builder

After you create a learning program, use Program Plan Builder to organize the program's specific elements, such as required and elective courses.

### Required Editions

With Winter '25, you can use the builder without creating all requirements from scratch first. You can import your program plan requirements and start working with them in the Program Plan Builder. See [Education Cloud Business APIs](https://developer.salesforce.com/docs/atlas.en-us.edu_cloud_dev_guide.meta/edu_cloud_dev_guide/edu_cloud_apis.htm).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

Before you work with the Program Plan Builder, [set up the Academic Operations app](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_academic_operations_app.htm&release=264.0.0&type=5 "Configure Academic Operations in Education Cloud to create academic courses and programs, define learning outcomes, manage academic schedules, and configure eligibility and policy rules.").

On the window that launches the Program Plan Builder, you associate a learning program with the plan that you’re about to create. Then, you can add courses to these types of grouping elements to create the plan.

- The **Required Courses** element contains courses that are required to complete a learning program.
- The **Elective Courses** element contains available electives or elective tracks that learners can add to their program.
- The **Reusable Collection** element is a group of courses that can exist in multiple program plans.
- The **Category** element contains other plan elements, such as Required Courses or Reusable Collections.

![The Program Plan Builder user interface](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/program_plan_builder.png)

- **[Create a Learning Program Plan](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_learning_program_plan.htm&release=264.0.0&type=5)**  
    Use Program Plan Builder to view, edit, save, cancel, and publish all your program plans. You can also organize the program's specific elements, such as required and elective courses, and add active versions of learning courses to each element.
- **[Edit a Learning Program Plan](https://help.salesforce.com/s/articleView?id=sfdo.ec_edit_a_learning_program_plan.htm&release=264.0.0&type=5)**  
    To ensure accurate data capture and visibility, edit program plans by using the Program Plan Builder.
- **[Delete a Learning Program Plan](https://help.salesforce.com/s/articleView?id=sfdo.ec_delete_a_learning_program_plan.htm&release=264.0.0&type=5)**  
    To maintain data accuracy, delete unused learning program plans.
- **[Create and Use Reusable Collections](https://help.salesforce.com/s/articleView?id=sfdo.ec_work_with_reusable_collections.htm&release=264.0.0&type=5)**  
    Build program plans more efficiently with reusable collections, which are course groups that appear in multiple program plans. For example, you can create a “General Education” collection of courses that applies to several different program plans.