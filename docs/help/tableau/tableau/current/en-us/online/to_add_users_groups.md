---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 37d6dc71e9538a7db53ab569985024fc8dfbc964574383900402d0c6fb75fdeb
title: Create a Group and Add Users to It
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/to_add_users_groups.md
canonical_url: https://help.tableau.com/current/online/en-us/to_add_users_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c8f5be1804e9a4cb08ea05d9fb393b11324e8b800c20e646d71c41857793bf17
description: Create a group and add users to it on Tableau Cloud.
---
[Skip to main content](#main-content)

# Create a Group and Add Users to It

As a site admin, you can organize Tableau Cloud users into groups to make it easier to manage multiple users. Groups can also be used by users (such as site admins, project owners, and content owners) to apply permission rules for Tableau content.

Users can belong to multiple groups.

## Create a group

1. On a site, click **Groups**, and then click New Group.
2. Type a name for the group.
    
    ![New Group form with options for group name, on demand access, and licensed users.](/tableau/current/en-us/online/en-us/Img/online_new_group.png)
3. Optionally, do one or both of the following:
    
    1. If your site is licensed with the [Embedded Analytics](https://help.tableau.com/current/online/en-us/license_product_keys.htm#embedding) usage-based model, select the Allow on-demand access check box to enable the on-demand access capability for embedding workflows.
        
        For more information, see one of the following: [On-demand access using connected apps with direct trust](https://help.tableau.com/current/online/en-us/connected_apps_direct.htm#ondemand) or [On-demand access using connected apps with OAuth 2.0 trust](https://help.tableau.com/current/online/en-us/connected_apps_eas.htm#ondemand).
    2. Select Grant role on sign in and select a minimum site role for the group. For more information, see [Grant License on Sign In](https://help.tableau.com/current/online/en-us/grant_role.htm).
4. Click Create.

**Note:** Every user (excluding users with on-demand access) added to a Tableau Cloud site becomes a member of the All Users group automatically. The All Users group exists in every site by default. You cannot delete this group, but you can set permissions for it.

## Add users to a group (Users page)

- On a site, click Users.
- Select the users you want to add to the group, and then select Actions > Group Membership.
    
    ![A user list with display names, two of which are selected to be part of a group action.](/tableau/current/en-us/online/en-us/Img/users7.png)
- Select the groups and then click Save.

## Add users to a group (Groups page)

- From the left navigation pane, click **Groups**, and then click the name of the group.
- On the Group's page, click **Add Users**.
    
    ![Group page showing the Add Users button.](/tableau/current/en-us/online/en-us/Img/groups_addusers.png)
- Select the users to be added, and then click **Add Users**.

![Add Users screen with a checkbox before each user name.](/tableau/current/en-us/online/en-us/Img/groups_addusers2.png)

## Dynamic group membership using assertions

Beginning in June 2024 (Tableau 2024.2), if you have OIDC or SAML authentication configured; or use Tableau connected apps or unified access tokens (UATs) for embedding workflows, you can dynamically control group membership through assertions. When configured, at runtime during user authentication, Tableau receives the assertion and then evaluates membership in groups and thus the content whose permissions are dependent on those groups. Users are assigned to group based on the assertion and membership is only effective while the users are signed in.

The process to dynamically control group membership through assertions requires 1) enabling the setting and 2) ensuring the group membership claims are included in the assertions.

**Note:** Users added dynamically through assertions do not appear as users in Tableau Cloud.

### Step 1: Turn on the setting

For security purposes, group membership is only validated in an authentication workflow if the site setting is turned on.

1. Sign in to Tableau Cloud and go to Settings > General.
2. Under Assertions for Group Membership heading, select the Allow group assertions to enable group membership through SAML, OIDC, or JWT assertions check box.
    
    ![](/tableau/current/en-us/online/en-us/Img/abac_assertions_setting_cloud.png)
3. Then select the applicable assertion type check box to enable.

For more information about site settings, see [Assertions for Group Membership](https://help.tableau.com/current/online/en-us/sites_add.htm#assertions).

### Step 2: Ensure group membership claims are included in the assertion

Two custom group membership claims must be included in the respective OIDC, SAML or JWT assertion (using Tableau connected apps or unified access tokens) to specify group membership. The two custom group membership claims are:

- Group: `https://tableau.com/groups`
- Group names. These names should match local group names in Tableau Cloud exactly.

**Note:** Group sets can't be asserted.

For example assertions, refer to one of the following sections:

- [Dynamic group membership in OIDC claims](https://help.tableau.com/current/online/en-us/openid_auth.htm#assertions)
- [Dynamic group membership using SAML assertions](https://help.tableau.com/current/online/en-us/saml_online_requ.htm#assertions)
- Connected apps - direct trust: [Example JWTs](https://help.tableau.com/current/online/en-us/connected_apps_direct.htm#example)
- Connected apps - OAuth 2.0 trust: [Step 1: Before you begin](https://help.tableau.com/current/online/en-us/connected_apps_eas.htm#jwt)