---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37ed313344957283b7069103356b20c93c908b2795f38636d75a6f51ee17b109
title: Migrate Data Cloud Permission Sets using User Access Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_spaces_perm_set_migration.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces_perm_set_migration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f243a5c6f7c11e2a990f983550a4dac33b174e75baea355b4c6d3dc8a644f6d2
description: Learn how to use user access policies to grant updated Data Cloud permission sets to groups of users based on criteria you set.
products:
  - Data 360
release: "264"
---
# Migrate Data Cloud Permission Sets using User Access Policies

Learn how to use user access policies to grant updated Data Cloud permission sets to groups of users based on criteria you set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d212715e56">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d212715e56 ">To modify user access policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d212715e56 ">Manage User Access Policies</td>

          </tr>
        </tbody>
      </table>

Follow these steps to migrate all users assigned to a specific permission set to a new permission set.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note New permission sets become available on a rolling basis starting on September 4, 2025. For more information about the new permission sets, see these resources.

- [Refine User Access with New Data Cloud Standard Permission Sets](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2025_summer_new_perm_sets.htm&release=256&type=5&language=en_US)
- [Data Cloud Permission Set Transition Guide](http://sfdc.co/samergeguide)
- [Data 360 Standard Permission Sets](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&release=264.0.0&type=5 "A permission set defines the level of access and visibility that Salesforce users have to data and features in Data 360. Depending on your license, there are several standard permission sets provided for Data 360. The Salesforce admin assigns permission sets to users. We don’t recommend creating a custom permission set for Data 360 access, however you can combine the permissions sets with other Salesforce permission sets.")

To migrate subsets of users, add additional criteria to define your subgroups.

1. From Setup, in the Quick Find box, enter User Management Settings, and then select User Management Settings. Make sure that both the User Access Policies and Enhanced Interface for User Access Policies settings are enabled.
2. In the Quick Find box, enter User Access Policies, and then select **User Access Policies**.
3. Click **New User Access Policy**.
    
    ![Screenshot shows steps 2 and 3.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/permsets_uap_steps2_3.png)
4. Enter a value for the Policy Name and Description.
5. Click **Save**.
    
    ![Screenshot shows steps 4 and 5.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/permsets_uap_steps4_5.png)
6. On the user access policy’s detail page, click **Edit Criteria** to configure the policy’s user criteria filters and actions.
    
    ![Screenshot shows step 6.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/permsets_uap_step6.png)
7. For Define User Criteria, select the following.
    1. For Resource, select Permission Set
    2. For Operator, select Equals
    3. For Value, select the API name of the permission set users currently have.
8. For Define Actions, select the following.
    1. For Action, select Grant.
    2. For Target, select Permission Set.
    3. For Value, select the API name of the permission set you want to grant to users. For a list of permission set API names, see the [Data Cloud Permission Set Transition Guide](http://sfdc.co/samergeguide).
9. Click **Save**.
    
    ![Screenshot shows steps 7, 8, and 9.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/permsets_uap_steps7_8_9.png)
10. Click **Apply Policy**. You can select a subset of users to apply the policy to, or click **Apply to All**.
    
    ![Screenshot shows step 10.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/permsets_uap_step10.png)

To confirm that the users were granted access correctly, review their individual user records. On the policy’s detail page under Recent User Access Changes, you can see when this policy was applied and the affected users.

After you’ve assigned new permission sets, use user access policies to revoke old perm sets.

#### See Also

- [_Salesforce Help_: Manually Grant or Revoke Access with a User Access Policy (Beta)](https://help.salesforce.com/s/articleView?id=platform.perm_manual_user_access_policies.htm&type=5&language=en_US)