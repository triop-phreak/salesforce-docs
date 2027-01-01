---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 482367dd44778c0564773bb394a19dd549dd43b87d95d5c4d768ebc5901ffeee
title: Assign Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_assign_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_assign_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff3cd0735898ab26ea6995345e6a5af81a25fb786204f846d6343cf07163eb33
description: To grant access to Distributed Marketing, follow these steps to assign the installed permission sets.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Assign Permissions

To grant access to Distributed Marketing, follow these steps to assign the installed permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26794e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26794e38 ">To manage permission set assignments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26794e38 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

Custom permissions and permission sets provide users access to Distributed Marketing licenses, objects, and functionality. Distributed Marketing has different permissions sets designed to give users, or groups of users, access to the functionality you want them to have. All Distributed Marketing permissions and permission sets have the mdcm\_15 Namespace prefix.

These Distributed Marketing custom permissions and permission sets are provided:

- DM Administrator
- DM Administrator License
- DM Approver
- DM Bulk Send
- DM Standard
- DM Standard License

The DMAdministrator License or DMStandard License permission sets must be assigned to use Distributed Marketing functionality, unless otherwise indicated. You use a single license when either permission set is assigned to a user. We recommend that you manage license access exclusively with these permission sets. You can view the remaining licenses in your organization by navigating to Setup, choosing Company Information, and then reviewing the Distributed Marketing row in Permission Set Licenses.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)

Note Different tasks within Distributed Marketing administration can require other custom or standard permissions. The minimum permissions required to perform any task are outlined in that task’s help and training documentation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)

Note A Distributed Marketing [permission set license](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_overview.htm&language=en_US) is assigned automatically when you assign the DM Administrator License or the DM Standard License permission set to a user. Avoid assigning the Distributed Marketing permission set license to users because it can cause difficulties when managing license consumption. Instead, manage licenses through permission set assignment as outlined on this page.

1. In Salesforce, navigate to **Setup**.
2. Use Quick Find to navigate to **Permission Sets**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_tip.png)
    
    Tip To assign multiple permissions, instead of navigating to Permission Sets, search for the user you want to assign permissions to. Select Edit Assignments under Permission Set Assignments. Assign multiple permissions from Available Permission Sets to Enabled Permission Sets, and save the changes.
3. Select a Distributed Marketing permission set or permission set license.
4. Click **Manage Assignments**.
5. Click **Add Assignments**.
6. Select users for the Distributed Marketing permission set or permission set license.
7. Click **Assign**.
8. Click **Done**.
9. To assign more permission sets, repeat the steps.

- **[Distributed Marketing Permissions](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_permissions.htm&release=264.0.0&type=5)**  
    Control access to Distributed Marketing using custom permissions and permission sets.
- **[Remove Distributed Marketing Licenses from Users](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_remove_permset.htm&release=264.0.0&type=5)**  
    Make Distributed Marketing licenses available for others by removing the permission sets and the permission set licenses from existing users.