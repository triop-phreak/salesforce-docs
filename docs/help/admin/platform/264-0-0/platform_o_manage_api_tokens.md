---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5a6adab764871cbd77dafbfa2bdbdf9840d830324aa43a2327ba30d8b91ba64
title: Manage API Tokens
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/platform_o_manage_api_tokens.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.platform_o_manage_api_tokens.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1e6c2c0718998bf8e7c6dc854b5ca2039be7546e9a027351c96349adb098e6b
description: Use API Tokens, based on OAuth 2.0 authentication protocol, as a means to access Own from Salesforce APIs. Treat API tokens as securely as any other type of password. Make sure to store this token in a safe and secure location.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Manage API Tokens

Use API Tokens, based on OAuth 2.0 authentication protocol, as a means to access Own from Salesforce APIs. Treat API tokens as securely as any other type of password. Make sure to store this token in a safe and secure location.

API tokens automatically expire after 180 days, whether they are in use or not. Once an API token expires, it is deleted and the user will not have access to our APIs. To maintain API access, revoke and regenerate API tokens before they expire. A user can only have one API token at a time. After generating a new API token, insert the new access key into the script in the API, see the API documentation. API tokens are cross-regional, meaning one API token works for all regions. A user’s role and Business Units determine their access. To disable the API token option and limit user access, contact support.

## Create an API Token

1. From the lower left navigation bar, click Edit Profile.
2. From the lower left navigation bar, click Edit Profile.
3. From the lower left navigation bar, click Edit Profile.
4. At the bottom of the API Token section, click Generate.
    
    The New API Token dialog box appears.
5. The newly generated personal API Token appears (hidden) in the field. If you want to view the hidden API token string, click the view icon (optional).
6. Click Copy to copy the token into your clipboard.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note For security reasons, the token will appear only once. You won’t be able to see it again after the dialog box closes! Make sure to store it in a safe and secure location.

An email will be sent to the user, confirming the creation of a new API Token.

After generating a new API token, insert the new access key generated into the script in the API. See the [API documentation](https://developer.salesforce.com/docs/platform/own-api/references/own-api-rest).

## Revoke an Existing API Token

Important: Do not confuse revoking an API token in the application with revoking an OAuth token in Salesforce, which is a different procedure serving a different purpose.

1. Sign in to your account.
2. From the user drop-down menu on the upper right-hand corner, go to the Edit Profile page, and click Revoke.
    
    The Revoke API token confirmation dialog box appears.
3. Read the warning message, and click Revoke, to confirm revoking the API token.

Revoking an API Token is not reversible, and the API token will be revoked across all of your regions.

You will receive an email message confirming that your API token has been revoked.