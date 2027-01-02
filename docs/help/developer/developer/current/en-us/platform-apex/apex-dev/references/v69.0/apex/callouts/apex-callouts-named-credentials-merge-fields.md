---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ffef6983c111c502434fa651b3cb234861a0b2868806cede1ce0ce16ea062b94
title: Merge Fields for Apex Callouts That Use Named Credentials
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/callouts/apex-callouts-named-credentials-merge-fields.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-named-credentials-merge-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ed757530499c0c51cfbaf7ccb95c731aa21a2e02e529238536d9aa7092300a1
products:
  - Salesforce Platform
---

# Merge Fields for Apex Callouts That Use Named Credentials

To construct the HTTP headers and request bodies of callouts to endpoints that are specified as named credentials, use these merge fields in your Apex code.

| Merge Field                                             | Description                                                                                                                                                                                                                                                                     |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `{!$Credential.Username}`<br/>`{!$Credential.Password}` | Username and password of the running user. Available only if the named credential uses password authentication. For an example, see [Non-standard authentication with username and password](#using-credentialusername-and-credentialpassword-for-non-standard-authentication). |
| `{!$Credential.OAuthToken}`                             | OAuth token of the running user. Available only if the named credential uses OAuth authentication. For an example, see [OAuth authentication](#using-credentialoauthtoken-for-oauth-authentication).                                                                            |
| `{!$Credential.AuthorizationMethod}`                    | Valid values depend on the authentication protocol of the named credential.<ul><li>`Basic`—password authentication</li><li>`Bearer`—OAuth 2.0</li><li>`null`—no authentication</li></ul>                                                                                        |
| `{!$Credential.AuthorizationHeaderValue}`               | Valid values depend on the authentication protocol of the named credential. <ul><li>_Base-64 encoded username and password_—password authentication</li><li>_OAuth token_—OAuth 2.0</li><li>`null`—no authentication</li></ul>                                                  |
| `{!$Credential.OAuthConsumerKey}`                       | Consumer key. Available only if the named credential uses OAuth authentication.                                                                                                                                                                                                 |

## Using {!$Credential.Username} and {!$Credential.Password} for non-standard authentication



```apex
// non-standard authentication
req.setHeader('X-Username', '{!$Credential.Username}');
req.setHeader('X-Password', '{!$Credential.Password}');
```

## Using {!\$Credential.OAuthToken} for OAuth authentication



```apex
req.setHeader('Authorization', '{!$Credential.OAuthToken}');
```

When you use merge fields to construct HTTP headers and request bodies, keep these considerations in mind.

- To allow Apex code to use merge fields to populate the HTTP header and request body with org data when the callout is made, a Salesforce admin must enable **Allow Merge Fields in HTTP Header** and **Allow Merge Fields in HTTP Body** on the named credential. See [Create or Edit a Named Credential](https://help.salesforce.com/s/articleView?id=sf.nc_create_edit_named_credential.htm) in Salesforce Help.
- To access or input custom headers, use Connect REST API. See [Named Credentials Resources](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_named_credentials_resources.htm) in the Connect REST API Developer Guide.
- When you use these merge fields in HTTP request bodies of callouts, you can apply the `HTMLENCODE` formula function to escape special characters. The formula must start with HTMLENCODE, and other formula functions aren't supported. `HTMLENCODE` can’t be used on merge fields in HTTP headers. This example escapes special characters that are in the credentials.

  

  ```apex
  req.setBody('Username:{!HTMLENCODE($Credential.Username)}')
  req.setBody('Password:{!HTMLENCODE($Credential.Password)}')
  ```

- When you use these merge fields in SOAP API calls, OAuth access tokens aren’t refreshed.

**See Also**

- [Custom Headers and Bodies of Apex Callouts That Use Named Credentials](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-named-credentials-custom-headers-bodies.md)
- [Named Credentials as Callout Endpoints](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-named-credentials.md)
- [_Knowledge Article_: Named credential OAuth token doesn't get automatically refreshed with Salesforce SOAP API endpoint](https://help.salesforce.com/articleView?id=Named-credential-oauth-token-doesn-t-get-automatically-refreshed-with-Salesforce-SOAP-API-end-point&type=1)
