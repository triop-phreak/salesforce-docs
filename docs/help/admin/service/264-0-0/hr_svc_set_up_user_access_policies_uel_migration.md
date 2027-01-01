---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6b1ff0f3f35010b0754535bd079d93ad8afadb856e465133dc82c6b9f981031
title: Set Up User Access Policies for UEL Migration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/hr_svc_set_up_user_access_policies_uel_migration.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.hr_svc_set_up_user_access_policies_uel_migration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6778840b6f7ef3aad8a1603a82c2b57cad36f19f3eb4fb3ef9be971898ac76cc
description: After the migration is successful, assign the required permission sets to your migrated employee users. We recommend assigning the Employee Enablement Program Unified Employee User and the Employee Hub Unified Employee User permission sets.
products:
  - Service Cloud
release: "264"
---
# Set Up User Access Policies for UEL Migration

After the migration is successful, assign the required permission sets to your migrated employee users. We recommend assigning the Employee Enablement Program Unified Employee User and the Employee Hub Unified Employee User permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d96500e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96500e59 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96500e59 ">Assign Permission Sets AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96500e59 ">To remove permission set assignments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96500e59 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter User Management Settings, and then select **User Management Settings**.
2. Turn on **User Access Policies**.
3. In the Quick Find box, enter User Access Policies, and then select **User Access Policies**.
4. Click **New User Access Policy**.
5. Enter Policy Name and API Name for your policy, and then click **Save**.
6. Open the created user access policy.
7. Click **Edit Criteria**.
8. Under Define User Criteria, set Resource to Profile and Value to Unified Employee.
9. Under Define Actions, Set Action, Target, and Value to grant or revoke permission sets, permission set groups, and permission set licenses.
10. Save the policy.
11. Under Apply Policy to Users that Meet Criteria, click **Apply Policy**.
12. Select the users to apply the policy to and then click **Apply To Selected Users**.