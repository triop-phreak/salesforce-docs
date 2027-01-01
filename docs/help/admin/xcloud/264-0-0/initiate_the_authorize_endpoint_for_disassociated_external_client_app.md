---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0a0fc6fcf6948eaf00c5fd5dfe2133421db2f47cdecf60224be32e409571966
title: Initiate the Authorize Endpoint for a Disassociated External Client App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/initiate_the_authorize_endpoint_for_disassociated_external_client_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.initiate_the_authorize_endpoint_for_disassociated_external_client_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9cbc69c240728b405fa7c978eeb45f568e6f830dc16cbd3a20a04f9c3cef2b05
description: After the disassociated org metadata is configured with its own global settings file, initiate an OAuth flow to acquire an access token.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Initiate the Authorize Endpoint for a Disassociated External Client App

After the disassociated org metadata is configured with its own global settings file, initiate an OAuth flow to acquire an access token.

After the existing linked org metadata is updated to include its own global settings file, initiate an OAuth flow to acquire an access token. These steps are similar to the [OAuth 2.0 Web Server Flow for Web App Integration](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_web_server_flow.htm&type=5&language=en_US).

1. Copy the consumerKey from the global settings file. This value only exists in the global settings file after you deploy and retrieve the External Client App OAuth settings.
2. Paste the org’s URL and the consumer key into this URL in place of <org url> and <consumerKey>.
    
    ```
    <new org url>/services/oauth2/authorize?response_type=
    code&client_id=<consumerKey>& redirect_uri=https://www.example.com
    ```
3. To initiate the request for access, open the URL in a browser.
    
    Before Salesforce provides authorization codes, the authenticating users are asked to log in to Salesforce.
4. Sign in with the new org’s credentials.
    
    After a successful login, Salesforce redirects users to the approval page to grant access to the app. If users previously approved access, it isn’t necessary to approve access again.
5. To grant access, choose **Allow**.
    
    You’re redirected, and an authorization code is included in the URL.
6. Copy the authorization code from the URL in the browser.
7. Decode the authorization code using any URL decoder.
8. Copy the decoded authorization code.
9. Replace these values in the cURL request.
    
    - Replace <new org url> with the org’s URL.
    - Replace <authorization code> with the decoded authorization code from step 6.
    - Replace <clientKey> with the consumerKey field value from the global OAuth settings file.
    - Replace <clientSecret> with the consumerSecret field value from the global OAuth settings file.
    
    `curl -X POST <new org url>/services/oauth2/token -d 'grant_type=authorization_code&code=<authorization code>&client_id=<clientKey>&client_secret=<clientSecret>&redirect_uri=https://www.example.com' | json_pp`
10. Run the configured cUrl request in a terminal.
    
    A successful request returns an access token.
11. Verify that the access token works using Postman. Try accessing the UserInfo endpoint.