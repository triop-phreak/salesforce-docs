---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6f951b54f7af26a796bffc9a28cb9eb633c10cfa83bc98f66ddaad26125535f
title: Assign Permission Sets to Consumer Goods Managed Package Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_offline_app_permsets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_offline_app_permsets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de6b489d8e57c6d91e06ed5642a8643c9e557a2a5013e9ce6639710d8293b380
description: Give users access to specific features and functions without altering the existing profiles of the users.
products:
  - Consumer Goods
release: "264"
---
# Assign Permission Sets to Consumer Goods Managed Package Users

Give users access to specific features and functions without altering the existing profiles of the users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14450e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14450e61 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14450e61 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin,

- Verify that users have the Consumer Goods User license before assigning permission sets. Contact your Account Executive for assistance. See [View and Manage Your Permission Set Licenses](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_view.htm&type=5&language=en_US).
- Before you assign permission sets, make sure that the user is mapped to the CGCloud\_User\_Profile user profile.
- Review the considerations before assigning permission sets.

1. To use the Consumer Goods Cloud Managed package starting from Summer ’24, use the [Permission Sets from Summer 24](https://help.salesforce.com/s/articleView?id=ind.cg_permsets_re_from_summer24.htm&release=264.0.0&type=5 "Review the recommended managed package permission sets for different user roles within the Consumer Goods Cloud.") table. If you started using the Consumer Goods Managed package before Summer ’24, use the [Permission Sets before Summer 24](https://help.salesforce.com/s/articleView?id=ind.cg_permsets_re_before_summer24.htm&release=264.0.0&type=5 "Before Consumer Goods Summer ’24, permission sets were delivered as static resources (unmanaged permission sets) that customers had to add manually. To avail automatic managed package push upgrades, upgrade to Winter ’26 or higher. Migrate to managed permission sets and reapply your customizations to the new permission sets.") table.
2. Assign the appropriate [permission sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US) based on the user role from the relevant permission set table.
3. To confirm that users can access the features and functions they need, test the permissions in a sandbox environment. Then, deploy to production.

Your users can access specific Consumer Goods Cloud features based on their assigned permission sets. They don't need to change their existing profiles.

#### See Also

- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)
- [User Licenses](https://help.salesforce.com/s/articleView?id=ind.retail_concept_admin_userlicense.htm&type=5&language=en_US)
- [Deploy Additional Metadata for Consumer Goods Cloud Managed Packages](https://help.salesforce.com/s/articleView?id=ind.cg_task_deploying_additional_metadata.htm&release=264.0.0&type=5 "Download unmanaged permission sets and approval processes from the additional metadata folder in Static Resources. Set up approval processes for custom objects; and get object and field permissions for standard and custom objects using the unmanaged permission sets.")
- [Analyze, Report, and Manage Permissions with the User Access and Permissions Assistant](https://admin.salesforce.com/blog/2022/analyze-report-and-manage-permissions-with-the-user-access-and-permissions-assistant)