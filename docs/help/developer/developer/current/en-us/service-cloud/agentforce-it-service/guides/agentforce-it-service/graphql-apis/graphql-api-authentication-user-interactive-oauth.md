---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5cef18dcc7f717e79e4b25864c6a93d59a72a1e5a9f257a60e7801b8e56bfa12
title: "Authorization: User Sign-In"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/graphql-apis/graphql-api-authentication-user-interactive-oauth.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/graphql-api-authentication-user-interactive-oauth.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c884caf35831286a71d34c0df23dedee1bf2b4b11ec36a684512383cd54501f4
products:
  - Agentforce IT Service
---

# Authorization: User Sign-In

To access the Agentforce IT Service Configuration Management Database (CMDB) GraphQL API, you must authenticate using an OAuth 2.0 Authorization Code flow with user sign-in, so that API calls run under the signed-in user's identity.

You must have administrator access to your Salesforce org to create Connected Apps.

1.  Log in to your Salesforce org as an administrator.

2.  Create a Connected App (also known as an External Client App) and retrieve your OAuth credentials (Client ID and Client Secret). For detailed instructions, see [Authorization Through Connected Apps and OAuth 2.0](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/intro_oauth_and_connected_apps.htm).

3.  Obtain the authorization code from the Salesforce authorization URL.

    Execute the following request to receive an authorization code at your callback URL:

    Authorization request:

    ```nolang
    POST /services/oauth2/authorize
    Host: your-instance.salesforce.com
    Content-Type: application/x-www-form-urlencoded
    
    response_type=code
    client_id=<Your Client ID>
    redirect_uri=https%3A%2F%2Flocalhost%2F
    scope=api%20sfap_api
    ```

    Use the redirect URI from your Connected App.

4.  Exchange your authorization code for an access token.

    Submit a POST request to the token endpoint using the code from the previous step:

    ```nolang
    POST /services/oauth2/token
    Host: your-instance.salesforce.com
    Content-Type: application/x-www-form-urlencoded
    
    grant_type=authorization_code&
    code=<received from step 3>&
    redirect_uri=http://localhost/&
    client_id=<YOUR_CLIENT_ID>&
    client_secret=<YOUR_CLIENT_SECRET>
    ```

    Use the `access_token` you received in the `Authorization` header for your CMDB GraphQL requests.


