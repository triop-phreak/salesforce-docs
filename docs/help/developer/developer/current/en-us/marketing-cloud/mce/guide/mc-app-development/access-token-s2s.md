---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0650057ab5a77a967aafefdf080930db2123be56fb97532bde58c34bf4e27278
title: Access Token for Server-to-Server Integrations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-app-development/access-token-s2s.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/access-token-s2s.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4a02b517b3472692801191b140ad214c580b0a7cd58fca8a09a856735ebbd43
products:
  - Marketing Cloud Engagement
---


# Access Token for Server-to-Server Integrations

## Access Token Request

Construct a static endpoint for your request by appending v2/token to the Authorization Base URI provided to you when you created the API integration in Installed Packages. You can’t use legacy endpoints. Request an access token by providing the client ID and secret that you received when you created the API integration in Installed Packages.

When the access token expires, your application must request a new access token using the same v2/token route as before. The lifetime of an access token is 20 minutes.

**note:** The `client_id`, `client_secret`, `access_token`, and instance URL values in this document are fictitious. Replace these values with the appropriate values for your own instance and account.

### JSON Parameters

| Name          | Type   | Required | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ------------- | ------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| grant_type    | string | Required | Type of grant. Must be "client_credentials" for server-to-server integrations.                                                                                                                                                                                                                                                                                                                                                                                                 |
| client_id     | string | Required | Client ID issued when you create the API integration in Installed Packages.                                                                                                                                                                                                                                                                                                                                                                                                    |
| client_secret | string | Required | Client secret issued when you create the API integration in Installed Packages.                                                                                                                                                                                                                                                                                                                                                                                                |
| scope         | string | no       | Space-separated list of data-access permissions for your application. Review [REST API Permission IDs and Scopes](https://developer.salesforce.com/docs/marketing/marketing-cloud/mc-apis/rest-permissions-and-scopes.md) for a full list of permissions. If you don’t include the scope parameter in the request, the token is issued with the scopes specified on the API integration in Installed Packages. If you include the scope parameter and use an empty string for the values, the token is generated with no scope permissions. |
| account_id    | number | no       | Account identifier, or MID, of the target business unit. Use to switch between business units. If you don’t specify account_id, the returned access token is in the context of the business unit that created the integration.                                                                                                                                                                                                                                                 |

### Example Request

```js
Host: https://YOUR_SUBDOMAIN.auth.marketingcloudapis.com
POST /v2/token
Content-Type: application/json

{
"grant_type": "client_credentials",
"client_id": "2bfe9d72a4aae8f06a31025b7536be80",
"client_secret": "9d667c2b7fae7a329f32b6df17926154",
"scope": "email_read email_write email_send",
"account_id": "12345"
}
```

## Important Considerations

Follow these considerations when using the API directly and doing your own OAuth token management.

1.  Don’t request a new access token for every API call you make—each access token is reusable, and remains valid for 20 minutes. Making two API calls for every one operation is inefficient and causes throttling.
2.  Be careful where you store your client ID and secret. Never expose this information about the client side via JavaScript or store it in a mobile application. Store these credentials securely in your application.

## Access Token Return

Marketing Cloud Engagement returns an access token. Your application must extract the access token and store it safely.

Protect the access token as you would protect user credentials.

### Response Parameters

| Name              | Type   | Description                                                                                                                                                                                                                                                                                                      |
| ----------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| access_token      | string | Acts as a session ID that the application uses to make requests. The maximum length is 512 characters. Lifetime is 20 minutes.                                                                                                                                                                                   |
| token_type        | string | The type of token that you requested. This parameter always has the value “Bearer”.                                                                                                                                                                                                                              |
| expires_in        | number | Length of time in seconds that the token remains valid. The value has the value 1080, representing 1,080 seconds, or 18 minutes. The actual access token lifetime is 20 minutes, but the expires_in setting is 18 minutes because we recommend that you refresh your token two minutes before its lifetime ends. |
| scope             | string | Scope values assigned to the client ID and secret pair. Returns all scopes for the integration in Installed Packages if the request doesn’t contain scopes. If scopes are included in the request, it returns these scopes, provided that the integration has these scopes in Installed Packages.                |
| rest_instance_url | string | Your tenant’s REST base URL for making REST API calls.                                                                                                                                                                                                                                                           |
| soap_instance_url | string | Your tenant’s SOAP base URL for making SOAP API calls.                                                                                                                                                                                                                                                           |

### Example Response

```js
HTTP/1.1 200 OK
{
"access_token":"69d8034fa6b281ffa1ed622144b66a61.a2894b8614772e68432f89ce29b66873example",
"expires_in":1080,
"token_type":"Bearer",
"rest_instance_url":"mc563xyzgzs27c5t9-42k63xyzgm.rest.marketingcloudapis.com",
"soap_instance_url":"mc563xyzgzs27c5t9-42k63xyzgm.soap.marketingcloudapis.com",
"scope": "email_read email_write email_send"
}
```

### Example Error Response

```json
HTTP/1.1 401 Unauthorized
{
"error": "invalid_client"
"error_description": "Invalid client ID. Use the client ID in Marketing Cloud Installed Packages."
"error_uri": "https://developer.salesforce.com/docs"
}
```

## Related Items

- [Server-to-Server Integrations with Client Credentials Grant Type](https://developer.salesforce.com/docs/marketing/marketing-cloud/mc-app-development/integration-s2s-client-credentials.md)
- [Web and Public App Integrations with Authorization Code Grant Type](https://developer.salesforce.com/docs/marketing/marketing-cloud/mc-app-development/integration-app-auth-code.md)
- [Your Subdomain and Your Tenant's Endpoints](https://developer.salesforce.com/docs/marketing/marketing-cloud/mc-apis/your-subdomain-tenant-specific-endpoints.md)
