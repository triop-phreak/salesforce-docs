---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39660baf207eca355b40e967f77f59d6d5cac4f8d4a8d30a32160edd9b902d96
title: Edit a Learning Course or Learning Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_edit_a_learning_course_or_learning_program.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_edit_a_learning_course_or_learning_program.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0829473fb8a49d9ea3e9e7b0f2dc00f3e7090b982888c4001f8a9e03808b0633
description: Use Learning Wizard in the Academic Operations app to modify your learning.
products:
  - Education
release: "264"
---
# Edit a Learning Course or Learning Program

Use Learning Wizard in the Academic Operations app to modify your learning.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d164397e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d164397e76 ">To edit a learning course or learning program:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d164397e76 ">Education Cloud Full Access</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Academic Operations**.
2. From the app navigation menu, select the type of learning to modify. For example, Learning Programs.
3. On the action menu for the learning record, click **Edit in Learning Wizard**.
4. Provide the required details and click **Next**.
5. If needed, add or delete conditions for prerequisites, corequisites, and recommendations, and then click **Next**.
6. If needed, add learning outcomes, and then save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note

- Modifying the prerequisites, corequisites, and recommendations dissociates the learning foundation item, and associates a new learning foundation item with the learning.
- Resetting the conditions grouped by the OR logic deletes the associated learning foundation item record.
- You can’t change or delete the learning achievement and learning outcome associated with a learning. However, you can add new learning achievements and learning outcomes.

SEE ALSO:

- [Create a Learning Course](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_a_learning_course.htm&release=264.0.0&type=5 "Use the Learning Wizard in the Education Cloud Academic Operations app to create a learning course.")
- [Create a Learning Program](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_a_learning_program.htm&release=264.0.0&type=5 "Use the Learning Wizard in the Education Cloud Academic Operations app to create a learning program.")