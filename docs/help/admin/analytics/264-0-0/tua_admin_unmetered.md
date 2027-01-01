---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 422a423c9b7b632f6780fb8e62f6039ea9c77de0df6a7808e643dad633a77bf9
title: Assign Unmetered Tableau Next Licenses and Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_admin_unmetered.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_admin_unmetered.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a28155b9f979dcc42a9fb80da5fe962ca6c2d43c6efd37a1d956ed425e83bcf
description: To enable unmetered Tableau Next usage, assign an unmetered Tableau Next license to your users. You can assign permission sets and licenses within Tableau Next or create custom permission sets and assign them within Setup.
products:
  - Tableau Next
release: "264"
---
# Assign Unmetered Tableau Next Licenses and Permission Sets

To enable unmetered Tableau Next usage, assign an unmetered Tableau Next license to your users. You can assign permission sets and licenses within Tableau Next or create custom permission sets and assign them within Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5987e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5987e54 ">To assign Tableau Next permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5987e54 "><span>Tableau Unmetered Admin or Tableau Next Admin</span> permission set, Assign Permission Sets
              permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5987e54 ">To edit user permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5987e54 ">Manage Profiles and Permissions Sets</td>

          </tr>
        </tbody>
      </table>

Licenses that provide for unmetered usage are the unmetered Creator, Consumer, Limited Consumer, and Included App licenses, and the Unmetered User Based Access Tableau Next license. For more information about licensing and capabilities, see [Tableau Next Permission Sets and Licenses](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&release=264.0.0&type=5 "Each user that interacts with Tableau Next requires a license and a permission set. Each Tableau Next license maps to one or more standard permission sets that allow different levels of interaction with Tableau Next capabilities.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note Are you a Tableau user new to Salesforce setup? Review [_Tableau Help_: Tableau Next Setup Guide](https://help.tableau.com/current/tableau-next/en-us/tableau_next_setup_guide_activate_salesforce.htm).

#### See Also

- [_Salesforce Help_: View and Manage Users](https://help.salesforce.com/s/articleView?id=platform.admin_users.htm&language=en_US)

## Assign an unmetered Tableau Next license and permission set to a user

After users are created in Salesforce, you can assign permission sets to them within the Tableau Next app. Each Tableau Next permission set that you assign to a user consumes a license. You can view your license status as you assign permission sets.

1. For users that have an old Tableau Next permission set, go to Setup > Users > Permission Set Assignments. Click **Edit Assignments**, select the old permission set, click **Remove**, and click **Save**.
2. In Tableau Next, click **Administration**, and then click **Settings**.
3. Under Manage Users, click **Users**.
4. In the Users pane, click **Add**. You can view the permissions included in each permission set on the User Management page of Tableau Next Administration.
5. On the Add Users page, click **Provision Existing Users**. The users who aren’t assigned Tableau Next permission sets are listed.
6. Select the users that you want to assign Tableau Next licenses to, and click **Next**.
7. Select the user that you want to assign permission sets to. You can select multiple users if you want to bulk assign the same permission set to a set of users. Click **Assign Permission Set** to specify a Tableau Next permission set to the user(s) you selected. You can view your license status as you assign permission sets.
8. Review the assignments, and click **Next**.
9. Review your changes, and then click **Add Users**.

## (Optional) Create and assign a custom permission set

With Tableau Next Creator and Consumer licenses, you can provide users with unmetered access via a custom permission set.

Create your custom permission set with the **Access includes unmetered Analytics Insights and Agentic Analytics workloads** permission, and then assign the permission set to the users.

1. Create a custom permission set.
    1. From Setup, in the Quick Find box, enter permission sets, and then select **Permission Sets**.
    2. Click **New**.
    3. Enter a name for the label and click **Save**.
    4. From the new permission set you created, on the System tab, click **System Permissions**.
    5. Click **Edit** to edit the System Permissions. Select **Access includes unmetered Analytics Insights and Agentic Analytics workloads** from the list and save.
2. Add a custom permission set to a user.
    1. From Setup, in the Quick Find box, enter users, and then select **Users**.
    2. Select the user.
    3. On the Permission Set Assignments section, click **Edit Assignments**.
    4. For users that have an old Tableau Next permission set, select the old permission set, click **Remove**, and click **Save**. Then go back to the Permission Set Assignments section, and click **Edit Assignments** again.
    5. Select your custom permission set that has the **Access includes unmetered Analytics Insights and Agentic Analytics workloads** permission, and click **Add**.
    6. Click **Save**.