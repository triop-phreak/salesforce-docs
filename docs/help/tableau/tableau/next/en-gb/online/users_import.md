---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4dcbb7c1d11d13064f74802f4720c771c6ae77d27a115b12e2cc2c14fea7d9e7
title: Import Users
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/online/users_import.md
canonical_url: https://help.tableau.com/v0.0/online/en-gb/users_import.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb53fa954a82ae4fc154c2066cf11e9f59c3f8fe0a8023a80fa54132c750d632
description: Import users to a Tableau Cloud site from a CSV file.
---
[Skip to main content](#main-content)

# Import Users

To automate the process of adding users to a site, you can create a CSV file that contains user information, and then import the file. When you import the CSV file, you also specify the users’ authentication type.

This topic is intended for site administrators and discusses how to import users to a particular site. For information on how to import users at the tenant level in Tableau Cloud Manager as a cloud administrator, see [Manage Users With Tableau Cloud Manager](https://help.tableau.com/v0.0/online/en-gb/cloud_manager_users.htm).

**Note:** This topic contains the steps for importing, assuming that you have already created the CSV file. If you have not created the file yet, see [CSV Import File Guidelines](https://help.tableau.com/v0.0/online/en-gb/csvguidelines.htm) for a list of file format requirements and import options.

## Add users from a CSV file

1. When you’re signed in to the Tableau Cloud site, select **Users**.
2. Click Add Users and then click Import Users from File.
    
    ![A Site Admin can add users by email or import from a file.](/tableau/next/en-gb/online/en-gb/Img/users_add_online.png)
    
    The options you have in the Import Users dialog box depend on how users sign in to the site.
3. If you haven't already created or enabled an authentication configuration on the site, skip to the next step.
    
    If you've created or enabled an authentication configuration on the site, you can select one authentication method for the new users.
    
    - Select the authentication method if you have created and enabled Google, OIDC, SAML or Salesforce authentication and want the imported users to sign in to Tableau Cloud through that external identity provider (IdP).
    - Select Tableau with MFA if you want these users to have the default username (email address) and password authentication.
4. For File name, click Browse, navigate to the CSV file, and click **Open**.
5. To see account-specific information, select View Details.
    
    To continue, click Import Users, and then click Exit in the final dialog box.
    
    If a user already exists in the Tableau Cloud site, and the import file defines a different site role for them, they will get the new site role as defined in the CSV file, even if it is more restrictive than their current site role. This includes existing site administrators.