---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eaca3f251382557464d1540a273f5e88ac0b3748d4e9714528181bcb54fb7a0a
title: Google Authentication
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/online/security_auth_google.md
canonical_url: https://help.tableau.com/current/online/en-gb/security_auth_google.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fb3e052f9adacb2eef8011c90da630a221ef1a3918ea89a57a45a9e6f8338309
description: Enable Google accounts for single sign-on to Tableau Cloud using OpenID Connect.
---
[Skip to main content](#main-content)

# Google Authentication

If your organisation uses Google, you can enable Tableau Cloud or TCM to use Google accounts for single sign-on (SSO) with multi-factor authentication (MFA) using OpenID Connect. Tableau supports Google authentication as an authentication type. When you enable Google authentication, users are directed to the Google sign-in page to enter their credentials, which are stored and managed by Google.

## Configure authentication type

If your organisation already uses Google, then set the authentication type to Google in Tableau Cloud or TCM.

**For Tableau Cloud**

1. Sign in to Tableau Cloud as a site admin.
2. Select Settings > Authentication, click the New Configuration button and select Google from the Authentication drop-down.
    
    **Note:** If Google is not on the list of available options, then Google Authentication is already enabled for your site.
3. Enter a name for the configuration and click Save Changes.
    
    ![](/tableau/current/en-gb/online/en-gb/Img/to_site_auth_google.png)
    
    **Note:** Configurations created before January 2025 (Tableau 2024.3) can't be renamed.
4. Add new users (or update any previous users) to use Google as their configured authentication type.
    
    - To add users, see [Add Users to a Site](https://help.tableau.com/current/online/en-gb/sites_addusers.htm).
    - To update a user's authentication method, see [Set the User Authentication Type](https://help.tableau.com/current/online/en-gb/users_set_auth_type.htm).

**For TCM**

1. Sign in to TCM as a cloud admin.
2. Select Settings > Authentication and select the Enable an additional authentication method tick box.
3. From the Authentication drop-down menu, select Google.
4. Add new users (or update any previous users) to use Google as their configured authentication type.
    
    - To add users, see [Manage Users With Tableau Cloud Manager](https://help.tableau.com/current/online/en-gb/cloud_manager_users.htm).
    - To update a user's authentication method, see [Set the User Authentication Type](https://help.tableau.com/current/online/en-gb/users_set_auth_type.htm).