---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df910086cb07d72b4e219cf3bfbefad2f82187acea3720d9fbc1ea3e67c73e33
title: Initiate the Authorize Endpoint for an Associated External Client App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/initiate_the_authorize_endpoint_for_associated_external_client_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.initiate_the_authorize_endpoint_for_associated_external_client_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b97ad5b9b5d8fa39557e3bc247c2bdc87d0a4081faca392f976358bcaec0216
description: After the associated org metadata is configured to reference the developer org’s global settings file, initiate an OAuth flow to acquire an access token.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Initiate the Authorize Endpoint for an Associated External Client App

After the associated org metadata is configured to reference the developer org’s global settings file, initiate an OAuth flow to acquire an access token.

These steps are identical to the process to [Initiate the Authorize Endpoint for the Linked Org](https://help.salesforce.com/s/articleView?id=xcloud.initiate_the_authorize_endpoint_for_the_linked_org.htm&release=264.0.0&type=5 "After org 2 is configured to reference org 1’s global settings file, initiate an OAuth flow to acquire an access token."), which are based on the [OAuth 2.0 Web Server Flow for Web App Integration](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_web_server_flow.htm&release=264.0.0&type=5 "To integrate an external web app with the Salesforce API, use the OAuth 2.0 web server flow, which implements the OAuth 2.0 authorization code grant type. With this flow, the server hosting the web app must be able to protect the external client app’s identity, defined by the client ID and client secret.").

1. Copy the consumerKey from the global settings file. This value only exists in the global settings file after you deploy and retrieve the External Client App OAuth settings.
2. Paste org 3’s URL and the consumer key into this URL in place of <new org url> and <consumerKey>.
    
    ```
    <new org url>/services/oauth2/authorize?response_type=code&client_id=<consumerKey>&redirect_uri=https://www.example.com
    ```
3. To initiate the request for access, open the URL in a browser.
4. Sign in with org 3’s credentials.
    
    You’re redirected, and an authorization code is included in the URL.
5. Copy the authorization code from the URL in the browser.
6. Decode the authorization code.
7. Copy the decoded authorization code.
8. Replace these values in the cURL request.
    
    - Replace <new org url> with the org 3’s URL.
    - Replace <authorization code> with the decoded authorization code from step 6.
    - Replace <clientKey> with the consumerKey field value from the global OAuth settings file.
    - Replace <clientSecret> with the consumerSecret field value from the global OAuth settings file.
    
    `curl -X POST <new org url>/services/oauth2/token -d 'grant_type=authorization_code&code=<authorization code>&client_id=<clientKey>&client_secret=<clientSecret>&redirect_uri=https://www.example.com' | json_pp`
9. Enter the configured cUrl request into the terminal.
10. A successful request returns the access token.
11. Verify that the access token works using Postman. Try accessing the UserInfo endpoint.