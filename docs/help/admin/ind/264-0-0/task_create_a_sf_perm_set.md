---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4bb70e196f00dae49344fe977b0031b30a2dccd58b56d4d236140e4dc33d96c
title: Create a Salesforce Permission Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/task_create_a_sf_perm_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.task_create_a_sf_perm_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13c5912582e2fa1c222d71bda7310942c3d06ef813a73d664e64b6f35a5fc84e
description: After you create a user account for the integration user, create a permission set to give the user permissions to query the files in the Salesforce org. Then, in orgs where Salesforce Files is enabled, use the permission set to give the integration user permissions to list and download files. Assign the permission set to the integration user and the connected app.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Salesforce Permission Set

After you create a user account for the integration user, create a permission set to give the user permissions to query the files in the Salesforce org. Then, in orgs where Salesforce Files is enabled, use the permission set to give the integration user permissions to list and download files. Assign the permission set to the integration user and the connected app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4341e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4341e38 ">To crawl public files in the org:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4341e38 ">Query All Files</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4341e38 ">To crawl privately shared files, except for the files in private libraries:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4341e38 ">Modify All Data</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4341e38 ">To crawl private files:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4341e38 ">View All Data</td>

          </tr>
        </tbody>
      </table>

To view the notes captured by interaction summaries, ensure you have SOQL access to the InteractionSummary sObject type. Ensure that the access to InteractionSummary sObject includes access to these fields: ID, IsDeleted,ConfidentialityType, SystemModStamp,CreatedDate, LastModifiedDate, Name, MeetingNotes, NextSteps, and Status.

1. To create a permission set:
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Click **New**.
    3. Enter the name of the permission set, for example, ERISalesforceFilesCrawler.
    4. Save the permission set.
    5. On the Permission Sets page, under Apps, click **App Permissions** | **Edit**.
    6. Select **Query All Files**.
        
        Integration users with the Query All Files permission can crawl the public files in the org.
    7. Save your changes.
    8. On the confirmation window, save the permission again.
2. To assign the user the permission set:
    1. On the Permission Sets page, click **Manage Assignments**.
    2. Click **Add Assignment**, select the user that you created, and then click **Assign**.
3. To crawl private and privately shared files:
    1. Click **Back to: Permission Set**.
    2. Under System, click **System Permissions** | **Edit**.
    3. Select **Modify All Data** for private files or **View All Data** for privately shared files permissions.
    4. Save your changes.
4. To assign a permission set to a connected app:
    1. From Setup, in the Quick Find box, enter manage connected, and then select **Manage Connected Apps**.
    2. Click the connected app that you created, and then click **Manage Permission Sets**.
    3. Select the permission set to assign to the connected app, and then save your changes.

You’ve created a user and assigned the user the permission sets to explore the files in Salesforce Files.

#### See Also

- [Who Can See My File?](https://help.salesforce.com/s/articleView?id=experience.collab_files_settings_perms.htm&type=5&language=en_US)