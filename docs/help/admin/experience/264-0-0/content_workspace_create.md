---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5e6b1886ff6e80443191581f5c48be7abc89adcce18b5d2a96ff80cc1e0778b
title: Create Libraries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/content_workspace_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.content_workspace_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83f635ad5a1af5281090f43b7f04d94169ae13e02f4678e5b2bde5be04bc77e7
description: Store, share, and manage your files in content libraries so you can decide who has access to files in each library and what permissions they have. Each org can have up to 2,000 libraries.
products:
  - Experiences
release: "264"
---
# Create Libraries

Store, share, and manage your files in content libraries so you can decide who has access to files in each library and what permissions they have. Each org can have up to 2,000 libraries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53158e80">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53158e80 ">To create libraries:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53158e80 ">
              <p>Manage Salesforce CRM Content</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Create Libraries</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53158e80 ">To add members to a library: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53158e80 ">
              <p>Manage Salesforce CRM Content </p>
              <p>OR</p>
              <p style="margin-bottom:0;"><samp class="parmname">Manage Library</samp>
                checked in your library permission definition</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53158e80 ">To assign library permissions to members:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53158e80 ">
              <p>Manage Salesforce CRM Content </p>
              <p>OR</p>
              <p style="margin-bottom:0;"><samp class="parmname">Manage Library</samp>
                checked in your library permission definition</p>
            </td>

          </tr>
        </tbody>
      </table>

Create a new library, add library members, and assign library permissions to the members.

1. From the My Libraries section of the Libraries tab home page, click **New**.
2. Enter a unique library name. If you want, add a description.
3. Click **Save and Add Members**. If you want to add members later, click the **Save and Close** button.
4. On the **Libraries** tab, click the library name if the library isn’t already open.
5. In the **Members** section, click **Add Members**. If the member you want to add isn’t listed, type their first name in the search box and click **Find**.
6. Select members from the Available Members box. Members can include individual Salesforce CRM Content users or public groups containing Salesforce CRM Content users. If you have many Salesforce CRM Content users, create a public group and add it to a library rather than adding users to the library individually.
7. To add the members to the library, click **Add**.
8. Click **Next**.
9. Select a library permission for each user or public group and click **Save**.

For more information, see [Manage Library Permissions](https://help.salesforce.com/s/articleView?id=experience.content_workspace_perm.htm&release=264.0.0&type=5 "A library permission is a group of privileges assigned to each Salesforce CRM Content library member. It determines the tasks that a member can perform in a particular library. The same user can have a different library permission in each library.").

Libraries are available to users even if they don’t have Salesforce CRM Content licenses. In Lightning Experience, users without Content licenses can view libraries and work with library files and folders. In Salesforce Classic, they can view libraries and access files from libraries. Libraries are available without Content by default. Manage these settings in two places:

- To enable access for everyone in your org, go to Setup. Enter General Settings in the Quick Find box, then select **General Settings**. Select **Libraries in Salesforce Files**.
- To control access for a subset of users, use the Access Libraries permission, available for profiles and permission sets on most standard user licenses.