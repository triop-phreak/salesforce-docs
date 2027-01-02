---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 88f7be7fd14661826a58c1de75b6ddfc8d4bb56c64d065d64d11fdbc9d414157
title: Import Users
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/users_import.md
canonical_url: https://help.tableau.com/current/online/en-us/users_import.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 746ae0bd08eb19933d08c0d6f5eff3821461b59705b4c1da219f25e5eacb893d
description: Import users to a Tableau Cloud site from a CSV file.
---
[Skip to main content](#main-content)

# Import Users

To automate the process of adding users to a site, you can create a CSV file that contains user information, and then import the file. When you import the CSV file, you also specify the users’ authentication type.

This topic is intended for site administrators and discusses how to import users to a particular site. For information on how to import users at the tenant level in Tableau Cloud Manager as a cloud administrator, see [Manage Users With Tableau Cloud Manager](https://help.tableau.com/current/online/en-us/cloud_manager_users.htm).

**Note:** This topic contains the steps for importing, assuming that you have already created the CSV file. If you have not created the file yet, see [CSV Import File Guidelines](https://help.tableau.com/current/online/en-us/csvguidelines.htm) for a list of file format requirements and import options.

## Add users from a CSV file

1. When you’re signed in to the Tableau Cloud site, select **Users**.
2. Click Add Users, and then click Import Users from File.
    
    ![A Site Admin can add users by email or import from a file.](/tableau/current/en-us/online/en-us/Img/users_add_online.png)
    
    The options you have in the Import Users dialog box depend on how users sign in to the site.
3. If you haven't already created or enabled an authentication configuration on the site, skip to the next step.
    
    If you've created or enabled an authentication configuration on the site, you can select one authentication method for the new users.
    
    - Select the authentication method if you have created and enabled Google, OIDC, SAML, or Salesforce authentication and want the imported users to sign in to Tableau Cloud through that external identity provider (IdP).
    - Select Tableau with MFA if you want these users to have the default username (email address) and password authentication.
4. For File name, click Browse, navigate to the CSV file, and click **Open**.
5. To see account-specific information, select View Details.
    
    To continue, click Import Users, and then click Exit in the final dialog box.
    
    If a user already exists in the Tableau Cloud site, and the import file defines a different site role for them, they will get the new site role as defined in the CSV file, even if it is more restrictive than their current site role. This includes existing site administrators.