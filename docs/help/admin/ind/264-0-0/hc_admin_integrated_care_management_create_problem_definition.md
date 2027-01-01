---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e679378fc09e0b8deb4cc5b38116ec3d94ffa12d4601835dc1fa359365cf797a
title: Create a Problem Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_create_problem_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_create_problem_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f92f9878531401e489b97a18a56511acc6d4afefe1eae7c2de99654894757b8c
description: Problem definitions instantiate to problems when templates that use them are used to create care plans. You can record commonly used information in these definitions, such as ICD codes, names, and descriptions. This information is copied over to Health Condition records when they’re instantiated.
products:
  - Health
release: "264"
---
# Create a Problem Definition

Problem definitions instantiate to problems when templates that use them are used to create care plans. You can record commonly used information in these definitions, such as ICD codes, names, and descriptions. This information is copied over to Health Condition records when they’re instantiated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41369e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41369e66 ">To create problem definitions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41369e66 ">Create access for Problem Definition</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41369e66 ">To edit problem definitions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41369e66 ">Edit access for Problem Definition</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41369e66 ">To delete problem definitions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41369e66 ">Delete access for Problem Definition</td>

          </tr>
        </tbody>
      </table>

Before you perform this task, we recommend you add the code sets or code set bundles that represent ICD codes to your org.

1. From the App Launcher, find and select **Problem Definitions**.
2. Click **New**.
3. Enter a name and description for the problem.
4. Select a priority for this problem.
5. Select a code set or code set bundle representing an ICD code in the **Code** field.
    
    If your problem is a condition, select the code that represents the condition. If your problem is a social determinant of health, select the code that represents the type of care barrier.
6. Select **Problem List Item** in the **Category** field.
7. Select **Health Condition**, **Barrier**, or **Care Gap** in the **Usage Type** field.
    
    If the problem is a condition, select **Health Condition**. If the problem is a social determinant of health, select **Barrier**. If the problem is a care gap, select **Care Gap**.
8. If your problem is a social determinant of health, select a barrier type.
9. Select **Active**.
10. Save your problem definition.

Next, let’s define a goal definition.