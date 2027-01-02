---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa56f2a297e5c2c46a79ff19fa6f0c84543851e13f75a2180766c08f4dfbc81f
title: "Authorization: Integration User"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/graphql-apis/graphql-api-authentication.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/graphql-api-authentication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 446df112f29954b2ea2ec85797974d88ffcddc049ec96f99824bb111e29e9ac2
products:
  - Agentforce IT Service
---

# Authorization: Integration User

To access the Agentforce IT Service Configuration Management Database (CMDB) GraphQL API, you must authenticate using an Integration User via a standard OAuth 2.0 flow.

You must have administrator access to your Salesforce org to create Integration Users and Connected Apps.

1.  Log in to your Salesforce org as an administrator.

2.  Create a dedicated User record with the Salesforce Integration **User License**.

3.  Assign the Integration User to a Permission Set that includes at least one of the following permissions. These permissions determine what data you can access via the API:

    -   `ItsrvcCnfgItmTypMgr`
    -   `ItsrvcCnfgItmOwner`
    -   `ItsrvcCnfgItmRead`
4.  Create a Connected App (also known as an External Client App) and retrieve your OAuth credentials (Client ID and Client Secret). For detailed instructions, see [Authorization Through Connected Apps and OAuth 2.0](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/intro_oauth_and_connected_apps.htm).

5.  Generate a Bearer Token by exchanging your client credentials for an access token.

    Send a POST request to the OAuth token endpoint:

    ```nolang
    POST /services/oauth2/token HTTP/1.1
    Host: your-instance.salesforce.com
    Content-Type: application/x-www-form-urlencoded
    
    grant_type=client_credentials&
    client_id=<YOUR_CLIENT_ID>&
    client_secret=<YOUR_CLIENT_SECRET>
    ```

    The response includes an access token:

    ```nolang
    {
      "access_token": "00D...",
      "instance_url": "https://your-instance.salesforce.com",
      "id": "...",
      "token_type": "Bearer",
      ...
    }
    ```

    Use the `access_token` value in the `Authorization` header of your CMDB GraphQL requests.


**See Also**  


-   [GraphQL API Authorization](https://developer.salesforce.com/docs/platform/graphql/guide/authorization.html)

