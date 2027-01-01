---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d06b129067b0bbaf50faccacc4dfe094e88094c15b20e8db8d84f1968d3852eb
title: Create a User Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_getstarted_user_groups_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_user_groups_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aaafb8377b9f23e2e198c3487bd461cab589c1542da4cdbc95b1d97a53a576d4
description: Create a user group to apply content permissions and workspace filters to a group of users who need access to specific accounts or workspaces.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a User Group

Create a user group to apply content permissions and workspace filters to a group of users who need access to specific accounts or workspaces.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33061e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33061e38 ">To create a user group:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33061e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. To the right of the navigation bar click the dropdown arrow and then click the account workspace settings gear icon.
2. From the account menu select **User Groups** and then click **Create New**.
3. Name your user group.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note User group names may not be more than 100 characters.
4. Configure the content permissions.
    1. To apply account and workspace permissions, click **Manage Account & Workspaces** and select the accounts that you want the user group to access.
    2. To enable access to specific workspaces, click the arrow next to the account and select the relevant workspaces.
    3. Save your selection.
    4. To apply collection permissions, click **Collection Permissions** and set the permissions. For more information, see [Collection Permissions for User Groups](https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_customize_collpers_groups.htm&release=264.0.0&type=5 "You can apply collection permissions to a user group. If the group includes users with different user roles, such as admins, power users, and viewers, the collection permissions don’t extend the individual user role permissions.").
    5. To restrict access to particular measurements or dimensions, select **Restrict**, and then click **Manage**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
        
        Note Each account has a limit to the number of available user roles. Select the required permissions.
    6. Select the field you want to restrict and use the arrows to move them into the restricted column.
    7. Save your selection.
5. Apply workspace group filters. Filters restrict query results from displaying selected dimensions, custom dimensions and custom measurements.
    1. To filter out specific fields, select the workspace from the dropdown, and then click **Add** to select the fields.
    2. Save your selection.
    3. To filter by a date range, select **Time Period**.
6. To add a user to a group, search for the user by email in the **Apply to Users** section, and then use the arrows to add or remove users. You can manage a user group only in the account that it was created in. Also, users must be created in the same account to be added to a user group.
7. Save the user group.

- **[Collection Permissions for User Groups](https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_customize_collpers_groups.htm&release=264.0.0&type=5)**  
    You can apply collection permissions to a user group. If the group includes users with different user roles, such as admins, power users, and viewers, the collection permissions don’t extend the individual user role permissions.