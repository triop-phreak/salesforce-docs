---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45fec7fe9ded891bd32222371ef5dd7c5be8405796f3bf18b8c13ed8e23eedf9
title: Create and Assign Guest User Permissions for Record Stage Overview Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/stage_management_create_assign_guest_user_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.stage_management_create_assign_guest_user_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1550f84c5e8790ce53339b9cc69db09b867d8d6541cbcf111674460875b6b4b
description: Create a permission set that provides Record Stage Overview access to Experience Cloud site guest users.
products:
  - Manufacturing
release: "264"
---
# Create and Assign Guest User Permissions for Record Stage Overview Access

Create a permission set that provides Record Stage Overview access to Experience Cloud site guest users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Education Cloud, Financial Services Cloud, Health Cloud, Insurance Cloud, Life Sciences Cloud, and Manufacturing Cloud. <a href="https://help.salesforce.com/s/articleView?id=ind.stage_management_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2546e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2546e68 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2546e68 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2546e68 ">To edit permission set assignments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2546e68 ">Be a member of the site AND Create and Set Up Experiences</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2546e68 ">To control who can view steps or tasks in Record Stage Overview component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2546e68 ">Record Stage Overview Standard Access</td>

          </tr>
        </tbody>
      </table>

Create a Stage Definition and configure a step definition for the tasks intended for community users. Assign manual tasks to queues and make them visible to external users. Create a custom community user to configure sharing settings and assign permission sets.

1. From Setup, find and select **Permission Sets**.
2. Click **New**.
3. Enter a Label.
    
    For example, Record Stage Overview For Community. By default, API Name is the same as the Label.
4. Save your changes.
5. On the Permission Set Overview page, click **Object Settings**, grant read access objects. For example, Application Form, Party profile and so on.
6. Grant read access to **Fulfillment Step Definition**.
7. On the Permission Set Overview page, click **System Permissions**, then click **Edit**.
8. Select **Access Activities** and **Edit Tasks**.
9. Optionally, select **Enables consumers and partners to execute Omniscripts, DRs, Cards through a Community or off platform**.

Configure field-level security for the Public field (IsVisibleInSelfService) on the Task object to be visible to admin user.