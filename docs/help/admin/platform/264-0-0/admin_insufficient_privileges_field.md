---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d05ff839ea489cdfdbd33b829dcb8b3088ec3d6ae7d1c209d7e067198669b8fa
title: Troubleshoot Field Access Issues
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/admin_insufficient_privileges_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.admin_insufficient_privileges_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a80e5ce59b3107cf03426ea0f570dfbc9975592f12f9a8cc25aaca18ea5a5270
description: Your users can experience access issues or insufficient privileges errors if field permissions or other features that control fields aren’t configured correctly.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Troubleshoot Field Access Issues

Your users can experience access issues or insufficient privileges errors if field permissions or other features that control fields aren’t configured correctly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The available user and data management options vary according to which Salesforce edition you have.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30564e64">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30564e64 ">To access features or complete tasks mentioned in this topic:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30564e64 ">See the related Help documentation.</td>

            </tr>
          </tbody>
        </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_tip.png)

Tip Instead of completing this task manually, get help from Setup with Agentforce. For example, tell the Setup agent, “Explain why Erin Donaghue is able to update the Status field on cases.” For more information, see [User Access Management in Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_user_access.htm&language=en_US).

- **[Troubleshoot Why a User Doesn’t Have Correct Access to a Field](https://help.salesforce.com/s/articleView?id=platform.admin_insufficient_privileges_field.htm&release=264.0.0&type=5)**  
    If your user can’t access a field, work through these steps to identify and fix the problem.
- **[Troubleshoot Why a User Has Unexpected Access to a Field](https://help.salesforce.com/s/articleView?id=platform.admin_insufficient_privileges_field.htm&release=264.0.0&type=5)**  
    If your user can view or edit a field, but this access isn’t intended, work through these steps to remediate the issue.

## Troubleshoot Why a User Doesn’t Have Correct Access to a Field

If your user can’t access a field, work through these steps to identify and fix the problem.

![Troubleshooting flowchart for if a user can't access a field, depicting same steps as in topic.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/field_missing_flowchart.png)

1. Determine which field on which object is the issue, and where the user is running into the issue.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)
    
    Note If the user is having trouble accessing a lookup or system field, check if the Require permission to view record names in lookup fields setting is enabled, If yes, users must have Read access to these records or the View All Lookup Record Names permission to view this data.
2. Check if the user’s field permissions are correct. Go to the user’s detail page in Setup, and click **View Summary**. In the Field Permissions tab, you can see all of the user’s assigned field permissions. If the user doesn’t have the required field permissions, move to the next step. If the user does have the correct field permissions, move to step 4.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)
    
    Note View All Data, Modify All Data, and View All Records or Modify All Records permissions for a given object don’t override field-level security. Users must still have field permissions to read or edit each field on an object.
3. Assign the appropriate field permissions. We recommend that you use permission sets and permission set groups to assign permissions. When possible, reuse existing permission sets and permission set groups, rather than creating new ones tailored to a specific user. However, make sure that you don’t assign more permissions than the user needs. After you assign the field permissions, check the user’s access. If the user still doesn’t have the correct access to the field, move to the next step.
4. Check the user’s profile, then see what page layouts the user is assigned via their profile. Check these page layouts in Object Manager or via the Field Accessibility view to make sure that the field is added to them. If this fix doesn’t solve the issue, move to the next step.
5. Check your validation rules in Object Manager. It’s possible to create rules that prevent a user from viewing or editing a field. If this fix doesn’t solve the issue, move to the next step.
6. Check for any custom Apex logic that’s being used to restrict users’ access to fields.

## Troubleshoot Why a User Has Unexpected Access to a Field

If your user can view or edit a field, but this access isn’t intended, work through these steps to remediate the issue.

![Troubleshooting flowchart for if a user has unexpected access to a field, depicting same steps as in topic.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/field_unexpected_flowchart.png)

1. Determine which field on which object the user can access, and where the user is able to get access.
2. Determine if one of these scenarios applies.
    1. Additional permissions: Some user permissions override page layouts and field-level security settings. For example, users with the Edit Read Only Fields permission can always edit read-only fields regardless of any other settings. Users with the View Concealed Field Data permission can view field data, such as sensitive or personally identifiable information, that’s concealed from other users. And users with the View All Lookup Record Names permission can view record names in lookup fields regardless of sharing settings.
    2. Universally required fields: You can override field-level security or any less restrictive settings on page layouts by making a custom field universally required.
3. Check if the user’s field permissions are correct. Go to the user’s detail page in Setup, and click **View Summary**. In the Field Permissions tab, you can see all of the user’s assigned field permissions. If the user has more field permissions than intended, move to the next step. If the user does have the correct field permissions, move to step 5.
4. If the user has more field permissions than they need, click the permission's row-level action, and then click **Access Granted By** to see which profile, permissions sets, or permission set groups are granting this access. You can change the user’s profile or remove their permission set or permission set group assignments. You can also modify the included permissions, but doing so affects all users assigned the same profile, permission set, or permission set group.
5. Check for any custom Apex logic that’s being used to give users access to fields.

#### See Also

- [Additional Considerations for Troubleshooting Access Issues](https://help.salesforce.com/s/articleView?id=platform.admin_troubleshoot_considerations.htm&release=264.0.0&type=5 "Review these object-specific considerations and additional features that can affect what your users can see or access.")
- [Field Permissions](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&release=264.0.0&type=5 "Field permissions, or field-level security, lets you specify whether users can view or edit each field for an object.")
- [Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&release=264.0.0&type=5 "A permission set is a collection of settings and permissions that give users access to various tools and functions. Permission sets extend users’ functional access without changing their profiles and are the recommended way to manage your users’ permissions.")
- [Verify Access for a Particular Field](https://help.salesforce.com/s/articleView?id=platform.checking_field_accessibility_for_a_particular_field.htm&release=264.0.0&type=5 "See whether access to a field is restricted and at what level—record type, user profile, or field.")