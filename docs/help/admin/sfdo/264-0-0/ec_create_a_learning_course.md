---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d4e1a7e8bececd8371cd198e83343dc439d48b76d531c8b0f3de652088ecc8a
title: Create a Learning Course
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_a_learning_course.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_a_learning_course.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d371ba7e2a072dc810a3ff126c3f32365b64aa0f38815bc1c5ef69493e0229d4
description: Use the Learning Wizard in the Education Cloud Academic Operations app to create a learning course.
products:
  - Education
release: "264"
---
# Create a Learning Course

Use the Learning Wizard in the Education Cloud Academic Operations app to create a learning course.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d156720e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d156720e76 ">To create a learning course:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d156720e76 ">Education Cloud Full Access</td>

          </tr>
        </tbody>
      </table>

Before you begin, complete these prerequisites.

- Turn on Academic Operations.
- Set up the Learning Achievement and Learning Achievement Configuration objects in your org. See [Set Up the Academic Operations App](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_academic_operations_app.htm&release=264.0.0&type=5 "Configure Academic Operations in Education Cloud to create academic courses and programs, define learning outcomes, manage academic schedules, and configure eligibility and policy rules.").

1. From App Launcher, find and select **Academic Operations**.
2. On the home page, from the app navigation menu, select **Learning Courses**.
3. Click **New from Learning Wizard**.
4. Enter a name for the course.
5. To make the course available, select **Active**.
6. Enter other details, and then click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note For the learning course to show up in course, prerequisite, and corequisite lookups, make sure that the learning record that’s associated with the learning course has a status of Published.
7. If needed, click the appropriate tab to specify prerequisites, corequisites, recommendations, or other criteria for enrollment in the course.
    1. To apply custom conditions, click **Set Conditions**. You can add multiple conditions grouped by logic.
    2. To apply learning rules, click **Set Learning Rule**, select the type, and then select the expression set.
8. To determine a student's eligibility for a course during a specific time frame, add educational characteristic requirement assignments. Click **Educational Characteristics**, and enter the required details.
9. Click **Next**.
10. To add key outcomes, click **Add Key Learning Outcome**, and then provide the necessary details.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note
    
    - The achievement type of the key outcomes of a course is learning course.
    - The system automatically selects the default key-learning outcome as the primary. However, you can select any key learning outcome as the primary.
11. To add more outcomes, click **Add Additional Learning Outcome**, and then provide the necessary details.
12. Click **Finish**.

See Also:

- [Create a Policy Rule for Learning Requirements](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_a_policy_rule_for_learning_requirements.htm&release=264.0.0&type=5 "Create a policy rule using an expression set in Business Rules Engine (BRE) that can be applied as a learning requirement for a course or program.")
- [Enrollment Eligibility](https://help.salesforce.com/s/articleView?id=sfdo.ec_enrollment_eligibility_educhars.htm&language=en_US)