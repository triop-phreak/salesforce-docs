---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dae5d2b7870cd980ff39430324ada0ba4c9bf3403eb55ad8cd439896f3e62faa
title: Create a Local Group
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/groups_create_local.md
canonical_url: https://help.tableau.com/current/server/en-gb/groups_create_local.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b83c1c57daa47a05efc747ed63f70266ba2b965f7c3ea4c01a881ec98f04e82d
description: Create a local group and optionally grant a minimum site role on sign in.
---
[Skip to main content](#main-content)

# Create a Local Group

Local groups are created using the Tableau Server internal user management system. After you create a group you can add and remove users, as well as set a minimum site role to grant to users in the group when they sign in.

1. In a site, click **Groups**, and then click Local Group.
    
    ![Dialog box for creating a new local or active directory group.](/tableau/current/en-gb/server/en-gb/Img/grantrole_atgroup.png)
2. Type a name for the group.
3. To set a minimum site role for the group, select Grant site role on sign-in and select a minimum site role from the drop-down list.
    
    ![New Local Group creation form.](/tableau/current/en-gb/server/en-gb/Img/grant_localgroup.png)
4. Click Create.

## Dynamic group membership using assertions

Beginning in Tableau Server 2024.2, if you have SAML authentication configured or use Tableau-connected apps for embedding workflows, you can dynamically control group membership through assertions. When configured, at runtime during user authentication, Tableau receives the assertion and then evaluates membership in groups and thus the content whose permissions are dependent on those groups. Users are assigned to groups based on the assertion, and membership is only effective while the users are signed in.

The process to dynamically control group membership through assertions requires 1) enabling the setting and 2) ensuring the group membership claims are included in the assertions.

**Note:** Users added dynamically through assertions do not appear as users in Tableau Server.

### Step 1: Turn on the setting

This capability has two settings, a server-wide setting and site-level setting. The site-level setting can only be turned on if the server-wide setting has been enabled first. Consider turning on the site-level setting if you have site SAML or connected apps configured.

For security purposes, group membership is only validated in an authentication workflow if the setting is turned on.

1. Sign in to Tableau Server and navigate to the Settings page.
    
    **Note:** For a multi-site server, navigate to the Settings page for all sites.
2. Under Assertions for Group Membership heading, select the Allow group assertions to enable group membership through the SAML or JWT assertions tick box.
    
    ![](/tableau/current/en-gb/server/en-gb/Img/abac_assertions_setting_server.png)
3. (Optional) If you have site SAML or connected apps configured at the site level, do the following:
    
    1. Navigate to the site, go to the Settings page and then under Assertions for Group Membership heading, select the Allow group assertions to enable group membership through SAML or JWT assertions tick box.
    2. Select the applicable assertion type tick box to enable.

For more information about the settings, see one of the following topics:

- Server-wide - [Server Settings (General and Customisation)](https://help.tableau.com/current/server/en-gb/maintenance_set.htm)
- Site-level - [Site Settings Reference](https://help.tableau.com/current/server/en-gb/sites_add.htm)

### Step 2: Ensure group membership claims are included in the assertion

Two custom group membership claims must be included in the respective SAML, OIDC or JWT assertion to specify group membership. The two custom group membership claims are:

- Group: `https://tableau.com/groups`
- Group names: These names should match local group names in Tableau Server exactly.

For example assertions, refer to one of the following sections:

- [Dynamic group membership using SAML assertions](https://help.tableau.com/current/server/en-gb/saml_requ.htm#assertions)
- Connected apps - direct trust: [Example JWTs](https://help.tableau.com/current/server/en-gb/connected_apps_direct.htm#example)