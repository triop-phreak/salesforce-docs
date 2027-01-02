---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f14c848b4d128687f78f36694fa94f4cf9ce7de21ccf70f38d5284f6f19a728d
title: Personal Access Tokens for Tableau Cloud Manager
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/cloud_manager_personal_access_tokens.md
canonical_url: https://help.tableau.com/current/online/en-us/cloud_manager_personal_access_tokens.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7ed9d257b2af17c2a202f8af62b5c5d50903ae601d1acbbde0f56096bfe34c6c
description: Create and revoke personal access tokens to authenticate to the Tableau Cloud Manager REST API.
---
[Skip to main content](#main-content)

# Personal Access Tokens for Tableau Cloud Manager

Personal access tokens (PATs) provide you with the ability to create long-lived authentication tokens. PATs enable you to sign in to the Tableau Cloud Manager (TCM) REST API without requiring hard-coded credentials (username and password) or interactive sign-in. For more information, see [Tableau Cloud Manager REST API](https://help.tableau.com/current/api/cloud-manager/en-us/index.html).

> [!WARNING]
> 
> **Important:** TCM PATs can't be used to sign in to the Tableau REST API. To authenticate to the Tableau REST API, you must use PATs generated in Tableau Cloud. For more information about how to use PATs with Tableau Cloud, see [Personal Access Tokens](https://help.tableau.com/current/online/en-us/security_personal_access_tokens.htm).

We recommend creating PATs for automated scripts and tasks that are created with the Tableau Cloud Manager REST API:

- **Improve security:** PATs reduce risk in the event credentials are compromised. Instead of using a username and password, users can reduce the impact of credential compromise by using a personal access token for automated tasks. If a PAT gets compromised or is used in automation that's failing or posing a risk, you can revoke the PAT instead of rotating or revoking the user's credentials.
- **Manage automation:** A PAT can be created for each script or task that is run. This allows you to silo and review automation tasks across your organization. Additionally, by using PATs, password resets, or metadata changes (username, email, etc.) on user accounts don't disrupt automation as it does when credentials are hard-coded into the scripts.

Notes:

- PATs are required to make a Tableau Cloud Manager REST API sign-in request to Tableau Cloud Manager (TCM) with multi-factor authentication (MFA) enabled with Tableau authentication.
- PATs aren't used for generic client access to TCM.
- PATs are automatically revoked when the TCM authentication method changes.
- The first time you sign in to the Tableau Cloud Manager REST API, a PAT must be created using the TCM UI using the procedure described below or in [Authentication](https://help.tableau.com/current/api/cloud-manager/en-us/docs/authentication.html) in the TCM REST API Help.

## Understand personal access tokens

When a personal access token (PAT) is created, it's hashed then stored in the repository. After the PAT is hashed and stored, the PAT secret is shown one time to the user and then no longer accessible after they dismiss the dialog. Therefore, users are instructed to copy the PAT to a safe place and handle it like a password.

When the PAT is used at run-time, Tableau Cloud Manager (TCM) compares the PAT presented by the user to the hashed value stored in the repository. If a match is made, then an authenticated session is started. In the context of authorization, the TCM session that is authenticated with a PAT has the same access and privileges as the PAT owner.

### About PAT expiration

Personal access tokens (PATs) expire if not used after 15 consecutive days or based on the token expiration value selected when creating the PAT, whichever comes first.

After PATs expire, they're unable to be used for authentication and removed from the cloud administrator's My Account Settings page.

## Tasks for managing cloud administrator's personal access tokens

### Create a PAT

This procedure requires you to copy a secret to a file. The secret is the string that you include in your automation scripts and will be used to authenticate to Tableau Cloud Manager (TCM). Handle the secret as you would a password: protect the secret and don't share it with others.

To create a PAT, follow these steps:

1. Sign in to Tableau Cloud Manager as a cloud administrator.
2. At the top of a page, click your profile image or initials, and then select My Account Settings.
3. Under Personal Access Tokens, click Create Token.
4. Enter a descriptive name for your token in the Token Name field.
5. Select the token expiration date and click Create Token.
6. In the Personal Access Token dialog box, click Copy Secret.
    
    ![](/tableau/current/en-us/online/en-us/Img/pats_secret.png)
7. Paste the secret to a file and store the file in a safe location.
8. When finished, click Done.

**Note:** A user can have up to 104 PATs.

### Revoke a PAT

Cloud administrators can revoke their PAT on their My Account Settings page using the following steps:

1. Sign in to Tableau Cloud Manager as a cloud administrator.
2. At the top of a page, click your profile image or initials, and then select My Account Settings.
3. Under the Personal Access Tokens section, identify the PAT that you want to revoke and then click Revoke Token.
4. In the Delete dialog box, click Delete.