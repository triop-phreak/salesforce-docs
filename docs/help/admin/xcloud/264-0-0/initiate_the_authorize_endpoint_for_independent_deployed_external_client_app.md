---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c14a658cc8c19346f2e403680412af9ad57dd7d6b19ead50f27e6948d20d2305
title: Initiate the Authorize Endpoint for the Deployed External Client App with a Global Settings File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/initiate_the_authorize_endpoint_for_independent_deployed_external_client_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.initiate_the_authorize_endpoint_for_independent_deployed_external_client_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 581ca4927d1dc859b8e2944346c26320aad355a0af4cf9fb9f422e3312c99701
description: After the new org metadata is configured with its own global OAuth settings file, initiate an OAuth flow to acquire an access token.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Initiate the Authorize Endpoint for the Deployed External Client App with a Global Settings File

After the new org metadata is configured with its own global OAuth settings file, initiate an OAuth flow to acquire an access token.

These steps are similar to the [OAuth 2.0 Web Server Flow for Web App Integration](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_web_server_flow.htm&type=5&language=en_US).

1. Copy the consumerKey from the global OAuth settings file. This value only exists in the global OAuth settings file after you deploy and retrieve the External Client App OAuth settings.
2. Paste org 3’s URL and the consumer key into this URL in place of <org url> and <consumerKey>.
    
    ```
    <org url>/services/oauth2/authorize?response_type=code&client_id=<consumerKey>& redirect_uri=https://www.example.com
    ```
3. To initiate the request for access, open the URL in a browser.
4. Sign in with the new org’s credentials.
    
    You’re redirected, and an authorization code is included in the URL.
5. Copy the authorization code from the URL in the browser.
6. Decode the authorization code.
7. Copy the decoded authorization code.
8. Replace these values in the cURL request.
    
    - Replace <new org url> with the org’s URL.
    - Replace <authorization code> with the decoded authorization code from step 6.
    - Replace <clientKey> with the consumerKey field value from the global OAuth settings file.
    - Replace <clientSecret> with the consumerSecret field value from the global OAuth settings file.
    
    `curl -X POST <new org url>/services/oauth2/token -d 'grant_type=authorization_code&code=<authorization code>&client_id=<clientKey>&client_secret=<clientSecret>&redirect_uri=https://www.example.com' | json_pp`
9. Run the configured cUrl request in a terminal.
    
    A successful request returns an access token.
10. Verify that the access token works using Postman. Try accessing the UserInfo endpoint.