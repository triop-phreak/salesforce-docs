---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ecf2bb181b792e1fc0e027f4b036b14508c5a8a8eca7d03aba449ee0d79f5a65
title: Create and Assign Lightning Console Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/console_lex_assign_perm_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.console_lex_assign_perm_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4bd6ef9694bb518297ae06aeae9f0b8a5f5a1e8d7c092570aa9cb150b9cc8e0c
description: If your org has purchased Lightning Console permission set licenses, you can assign the licenses to users with Salesforce Platform licenses to add access to Lightning console apps.
products:
  - Salesforce Platform
  - Service Cloud
  - Sales Cloud
release: "264"
---
# Create and Assign Lightning Console Permission Sets

If your org has purchased Lightning Console permission set licenses, you can assign the licenses to users with Salesforce Platform licenses to add access to Lightning console apps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an extra cost in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5980e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5980e82 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5980e82 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5980e82 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5980e82 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-console-264-0-0-production-enus/659d1a89-d54e-4e55-a699-2b99d5090a8e/images/icon_note.png)

Note Users with Salesforce licenses, such as Sales Cloud and Service Cloud feature licenses, already have the Lightning Console User permission enabled. You can’t disable this user permission for these users. Don’t assign the Lightning Console permission set license to those with Salesforce user licenses. These users can already access Lightning console apps.

Each Salesforce Platform license user needs a Lightning Console permission set license to use Lightning console apps. Creating a Lightning Console permission set and assigning it to a user auto-assigns the Lightning Console permission set license to that user.

Create a Lightning Console permission set that enables the following permission.

 
| User Permission | What It Enables |
| --- | --- |
| Lightning Console User | Ability to access and work with Lightning console apps. Users can access the apps from the Lightning Experience App Launcher. |

Create and assign the permission set to one or more Salesforce Platform users. You can assign the permission set either one at a time or in bulk.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-console-264-0-0-production-enus/659d1a89-d54e-4e55-a699-2b99d5090a8e/images/icon_important.png)

Important

Complete these steps only if your org has purchased Lightning Console permission set licenses.

1. Verify how many Lightning Console permission set licenses your Salesforce org has.
    
    From Setup, enter Company Information in the Quick Find box, then select **Company Information** and scroll down to Permission Set Licenses.You can see how many permission set licenses are available and have already been assigned. You can also see how many types of permission set licenses you have for different features.
2. Create the permission set.
    1. From Setup, enter Permission Sets in the Quick Find box, then select **Permission Sets**.
    2. Click **New**.
    3. Enter Lightning Console for the name.
    4. From the License dropdown menu, select **Lightning Console**.
    5. Click **Save**.
        
        The Permission Set Overview page shows the new permission set. Now add user permissions to the set.
    6. Click **System Permissions** to open the list of user permissions enabled by the Lightning Console permission set. Then click **Edit**.
    7. Enable **Lightning Console User**.
    8. Click **Save**.
3. Assign the permission set.
    1. Click **Manage Assignments** and then click **Add Assignments**.
    2. Select the users with Salesforce Platform licenses who need access to Lightning console apps, then click **Done**.
        
        When you assign the permission set to users, Salesforce auto-assigns the Lightning Console permission set license to those users.

After you assign the permission set, make sure to add the user’s profile to the Lightning console app. Go to App Manager in Setup and edit the Lightning console app.

#### See Also

- [Who Can Access Lightning Console Apps?](https://help.salesforce.com/s/articleView?id=service.console_lex_access.htm&release=264.0.0&type=5 "To access and use a Lightning console app, users must have the Lightning Console User permission and their profile must be added to the Lightning console app.")