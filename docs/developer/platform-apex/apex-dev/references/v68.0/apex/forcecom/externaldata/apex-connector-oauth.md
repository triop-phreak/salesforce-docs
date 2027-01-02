---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5514d26f06d70e5bce909f1ec64791eb70a5f6712be8980c4c4c5a7c72e401c7
title: OAuth for Salesforce Connect Custom Adapters
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/forcecom/externaldata/apex-connector-oauth.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-connector-oauth.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: baf39c3eff7705d635c9f2fefa81a4dca25b5851bea03330b6ea5835af11eaa2
products:
  - Salesforce Platform
---

# OAuth for Salesforce Connect Custom Adapters

If you use OAuth 2.0 to access external data, learn how to avoid access interruptions caused by expired access tokens.

Some external systems use OAuth access tokens that expire and need to be refreshed. We can automatically refresh access tokens as needed when:

- The user or external data source has a valid refresh token from a previous OAuth flow.
- The sync, query, or search method in your `DataSource.Connection` class throws a `DataSource.OAuthTokenExpiredException`.

We use the relevant OAuth credentials for the user or external data source to negotiate with the remote service and refresh the token. The `DataSource.Connection` class is reconstructed with the new OAuth token in the `DataSource.ConnectionParams` that we supply to the constructor. The search or query is then reinvoked.

If the authentication provider doesn’t provide a refresh token, access to the external system is lost when the current access token expires. If a warning message appears on the external data source detail page, consult your OAuth provider for information about requesting offline access or a refresh token.

For some authentication providers, requesting offline access is as simple as adding a scope. For example, to request offline access from a Salesforce authentication provider, add `refresh_token` to the `Default Scopes` field on the authentication provider definition in your Salesforce organization.

For other authentication providers, you must request offline access in the authentication URL as a query parameter. For example, with Google, append `?access_type=offline` to the `Authorize Endpoint URL` field on the authentication provider definition in your Salesforce organization. To edit the authorization endpoint, select **Open ID Connect** in the `Provider Type` field of the authentication provider. For details, see “Configure an OpenID Connect Authentication Provider” in the Salesforce Help.

**See Also**

- [Authentication for Salesforce Connect Custom Adapters](https://developer.salesforce.com/docs/platform/apex-dev/references/externaldata/apex-connector-authentication.md)
