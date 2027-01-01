---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 366591a1916f932669714550dd0fa2fba2ff0e659152a791b43d8cc5196900df
title: Assign Salesforce Users to Account Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_setup_user_sync_assign_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_user_sync_assign_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8abf726a7bc3391eb0718265d1de24302c6da89a91af7c613557ead728bf1a26
description: From Marketing Setup in Salesforce, assign users to Account Engagement. You can assign users individually, or based on public group, role, or role and subordinates.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Assign Salesforce Users to Account Engagement

From Marketing Setup in Salesforce, assign users to Account Engagement. You can assign users individually, or based on public group, role, or role and subordinates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29268e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29268e61 ">To assign Salesforce users to business units:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29268e61 ">Customize Application and Manage Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29268e61 ">To enable <span>Salesforce User Sync</span> or transfer
              user management to Salesforce: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29268e61 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note We recommend that most users, including admins, be assigned to the Marketing Users group. Use the Sales Users group for Sales reps only.

1. From Marketing Setup, in the Quick Find box, enter Business, then select **Business Unit Setup**.
2. Next to your business unit, click **Manage Users**.
3. Click **Edit User Assignments**.
4. Add users to the Marketing Users group and the Sales Users group.
5. Save your changes. To see a complete list of your assigned users, click View All Users.

After you assign users, the Account Engagement admin can update the roles for users in the Marketing Users group, and then transfer user management to Salesforce.

#### See Also

- [Managing Multiple Business Units](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_pbus_parent.htm&release=264.0.0&type=5 "Whether your enterprise has marketing goals based on geography or product lines, help each division focus on their own unique marketing objectives using multiple Account Engagement business units. Prospects and marketing assets are partitioned by business unit, so your divisions can market independently and still get a global view with B2B Marketing Analytics.")