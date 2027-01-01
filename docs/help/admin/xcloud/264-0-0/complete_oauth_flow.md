---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 799b26d68bdfab218e4ff72e22b50cf0a2a5a0f8e4a15295ba107d4038ddc534
title: Complete the OAuth Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/complete_oauth_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.complete_oauth_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9f3575f8a9c3764cab06e3781756c09ab1f76eae3b07302356ba69ebf5b770d
description: To verify that the external client app is operating correctly, perform an Authorize Endpoint request and a Token Endpoint request. The Token Endpoint request produces an API Access Token that can be used to access any Salesforce API.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Complete the OAuth Flow

To verify that the external client app is operating correctly, perform an Authorize Endpoint request and a Token Endpoint request. The Token Endpoint request produces an API Access Token that can be used to access any Salesforce API.

1. Copy the consumerKey from the global settings file. This value only exists in the global settings file after you deploy and retrieve the External Client App OAuth settings.
2. Paste the org’s URL and the consumer key into this URL in place of <org url> and <consumerKey>, and replace <callback URL> with the callbackUrl value listed in the OAuth global settings file.
    
    ```
    <new org url>/services/oauth2/authorize?response_type=
    code&client_id=<consumerKey>&redirect_uri=<callback URL>
    ```
3. To initiate the request for access, open the URL in a browser.
4. If prompted, log in, and then choose **Allow**.
    
    After a redirect, the encoded authorization code is included in the URL.
5. Copy the authorization code from the URL.
6. Decode the authorization code using any URL decoder.
7. Replace these values in the cURL request.
    
    - Replace <new org url> with the org’s URL.
    - Replace <authorization code> with the decoded authorization code from step 6.
    - Replace <clientKey> with the consumerKey field value from the global OAuth settings file.
    - Replace <clientSecret> with the consumerSecret field value from the global OAuth settings file.
    
    `curl -X POST <new org url>/services/oauth2/token -d 'grant_type=authorization_code&code=<authorization code>&client_id=<clientKey>&client_secret=<clientSecret>&redirect_uri=https://www.example.com' | json_pp`
8. Enter the configured cUrl request into the terminal.
    
    A successful request returns an access token.
9. Verify that the access token works using Postman API Platform to access an endpoint like UserInfo.
    
    For other endpoints that you can try to access, see the Salesforce REST API Developer Guide. [https://developer.salesforce.com/docs/atlas.en-us.api\_rest.meta/api\_rest/quickstart\_code.htm](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/quickstart_code.htm)