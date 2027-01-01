---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1dd59273047c6990b92ba93599c03b5836b964430d9a73f3ccc9911e7d46149
title: Assign Permission Sets Licenses and Permission Set to Therapy Orchestration Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_orchestration_assign_permission_sets_and_permission_set_licenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_orchestration_assign_permission_sets_and_permission_set_licenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ad26423156362f4dcdfe7459f5f1cdbe0dbae9088f34d2525a68eece75b5bc5
description: Enable users to execute advanced therapy workflows and automate task assignment by assigning the required permission sets licenses and corresponding permission sets.
products:
  - Life Sciences
release: "264"
---
# Assign Permission Sets Licenses and Permission Set to Therapy Orchestration Users

Enable users to execute advanced therapy workflows and automate task assignment by assigning the required permission sets licenses and corresponding permission sets.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d204857e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d204857e66 ">To create, edit, and delete Health Cloud data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d204857e66 ">
              <p>Health Cloud Foundation permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Health Cloud user
                permission</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d204857e66 ">To create, edit, and delete Life Sciences Cloud data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d204857e66 ">Health Cloud Starter permission set</td>

          </tr>
        </tbody>
      </table>

As a prerequisite, make sure you create and assign profiles for Therapy Orchestration users.

1. From Setup, in the Quick Find box, enter Users, and select **Users**.
2. Select the appropriate user for therapy orchestration.
3. In the Permission Set License Assignments related list, click **Edit Assignment**.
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
8. Click **Save**.