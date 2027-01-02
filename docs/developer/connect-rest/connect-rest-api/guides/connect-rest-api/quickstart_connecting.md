---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5cfa6e47027c30a975e104b014a07b9864d30d4051d2d365ffe87dd2c92afd81
title: "Step Three: Connect to Connect REST API Using OAuth"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/quickstart_connecting.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/quickstart_connecting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05fce526844e3ec9081f7a90eefe3c6aeaf8622799f84944c4c34deaa02bcd9b
products:
  - Salesforce Platform
---

# Step Three: Connect to Connect REST API Using OAuth

Use OAuth to connect to Salesforce and get an access token. Pass the access token in requests to Connect REST API.

Complete [Step Two: Set Up Authorization](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/CR_quickstart_oauth.md) to create an external client app and configure an OAuth flow before starting this task.

To make a request to Salesforce, substitute values from your org and external client app into these examples.

1.  Generate the access token.

    This cURL command generates an access token.

    ```
    curl -X POST https://{instanceName}.my.salesforce.com/services/oauth2/token -d 'grant_type=client_credentials' -d 'client_id={consumerKey}' -d 'client_secret={consumerSecret}'
    ```

    The value of `grant_type` depends on the OAuth authentication flow that you’re using. This example uses the [OAuth 2.0 Client Credentials Flow for Server-to-Server Integration](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_client_credentials_flow.htm&type=5), so the grant type is `client_credentials`. The response includes the server instance and the access token.

    ```
    {
    "access_token": "00DS7000000oxzo!AR8AQPXAhJNveaXDdPzbrtXqPykdVxBxtbLycpiyPmKyJm0Ku8gKKztulObJ1dhJU8Jt9W8k7FySsPAkvCnsadT_AbJTSW5T",
    "signature": "nUFHwtfIGLKDTHcLWmDBG8frv0t+HQGl/iCZFIQUarE=",
    "token_format": "opaque",
    "instance_url": "https://{instanceName}.my.salesforce.com"
    "id": "https://login.salesforce.com/id/00Dd000000XXXXXXX/005d000000XXXXX",
    "token_type": "Bearer",
    "issued_at": "1678833535086"
    }
    ```

2.  To request a Connect REST API resource, use the returned `instance_url` as the server instance. Pass the returned `access_token` as a `Bearer` token in the `Authorization` request header.

    ```
    curl -X GET https://{instanceName}.my.salesforce.com/services/data/v69.0/chatter/users/me -H 'Authorization: Bearer 00DS7000000oxzo!AR8AQPXAhJNveaXDdPzbrtXqPykdVxBxtbLycpiyPmKyJm0Ku8gKKztulObJ1dhJU8Jt9W8k7FySsPAkvCnsadT_AbJTSW5T'
    ```

If you get an `unsupported_grant_type` error, check the syntax of your cURL command. If you’re using Windows Command Prompt, replace single quotes (') in the examples with double quotes ("). For additional information about OAuth errors, see [OAuth 2.0 Authorization Errors](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_flow_errors.htm&type=5).
