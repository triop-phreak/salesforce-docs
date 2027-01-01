---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f07442d7cc05ed98089618892c5c457891d3b81dec59a6ed19992ddd0431d32a
title: Create a Learning Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_a_learning_program.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_a_learning_program.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd6cfdc4fda00301b07c2d380bf1c165c34b1e67997ae4daf4f2063d76bcc753
description: Use the Learning Wizard in the Education Cloud Academic Operations app to create a learning program.
products:
  - Education
release: "264"
---
# Create a Learning Program

Use the Learning Wizard in the Education Cloud Academic Operations app to create a learning program.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d115406e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115406e74 ">To create a learning program:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115406e74 ">Education Cloud Full Access</td>

          </tr>
        </tbody>
      </table>

Before you begin, complete these prerequisites.

- Academic Operations is enabled.
- The Learning Achievement and Learning Achievement Configuration objects are set up in your org. See [Set Up the Academic Operations App](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_academic_operations_app.htm&release=264.0.0&type=5 "Configure Academic Operations in Education Cloud to create academic courses and programs, define learning outcomes, manage academic schedules, and configure eligibility and policy rules.").

1. From App Launcher, find and select **Academic Operations**.
2. On the home page, from the app navigation menu, select **Learning Programs**.
3. Click **New from Learning Wizard**.
4. Select a program type, and then click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note Program types are available only if custom Learning Achievement Type records are configured.
5. Enter a name for the program.
6. To make the program available, select **Active**.
7. Enter other details, and then click **Next**.
8. If needed, click the appropriate tab to specify prerequisites, corequisites, recommendations, or other criteria for enrollment in the course.
    1. To apply custom conditions, click **Set Conditions**. You can add multiple conditions grouped by logic.
    2. To apply learning rules, click **Set Learning Rule**, select the type, and then select the expression set.
9. Click **Next**.
10. To add key outcomes, click **Add Key Learning Outcome**, and then provide the necessary details.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note
    
    - The achievement type of the key outcomes of a program is learning program.
    - The default key learning outcome is automatically selected as primary. However, you can choose any key learning outcome as primary.
11. To add additional outcomes, click **Add Additional Learning Outcome**, and then provide the necessary details.
12. Click **Finish**.

See Also:

- [Create a Policy Rule for Learning Requirements](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_a_policy_rule_for_learning_requirements.htm&release=264.0.0&type=5 "Create a policy rule using an expression set in Business Rules Engine (BRE) that can be applied as a learning requirement for a course or program.")