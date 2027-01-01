---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 435ee997cd57663b5f443928bcbb3214bea460bb9243da452cf1564928dae3fa
title: Assign Permission Sets and Permission Set Licenses To Your Advanced Therapy Management Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_assign_permission_sets_and_licenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_assign_permission_sets_and_licenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48a58a04774997315e9c4d54f7ca811004c5b187f6127761f4abff4659957673
description: Help users manage slots with Advanced Therapy Management by assigning them the required permission sets and permission set licenses.
products:
  - Life Sciences
release: "264"
---
# Assign Permission Sets and Permission Set Licenses To Your Advanced Therapy Management Users

Help users manage slots with Advanced Therapy Management by assigning them the required permission sets and permission set licenses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d155845e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d155845e66 ">To access Multi-Step Scheduling features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d155845e66 ">
              <p>Multi-Step Scheduling permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Multi-Step Scheduling
                features</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d155845e66 ">To create, edit, and delete Life Sciences Cloud data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d155845e66 ">
              <p style="margin-bottom:0;">Health Cloud Starter permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d155845e66 ">To create, edit, and delete Health Cloud data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d155845e66 ">
              <p>Health Cloud Foundation permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Health Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and select **Users**
2. Select the appropriate user.
3. In the Permission Set License Assignment related list, and click **Edit Assignment**.
4. Select these permission set licenses:
    - Health Cloud Starter (for Life Sciences Cloud) or Health Cloud Platform (for Health Cloud)
    - Multi-Step Scheduling
    - Action Plans
    - Industries Visit
    - Health Cloud Advanced Therapy Orchestration
5. Click **Save**.
6. In the Permission Set Assignments related list, click **Edit Assignment**.
7. Move the following permission sets to the Enabled Permission Sets list.
    - Health Cloud Starter (for Life Sciences Cloud) or Health Cloud Foundation (for Health Cloud)
    - Multi-Step Scheduling
    - Action Plans
    - Industries Visit
    - Health Cloud Advanced Therapy Orchestration
8. Save your work.