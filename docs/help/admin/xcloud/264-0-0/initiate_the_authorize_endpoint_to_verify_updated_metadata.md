---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1054efa0c6dfa46efe8096be1b41536c68d87dc37e79398e66af9e96cdf4a086
title: Initiate the Authorize Endpoint to Verify the Updated Metadata
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/initiate_the_authorize_endpoint_to_verify_updated_metadata.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.initiate_the_authorize_endpoint_to_verify_updated_metadata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7791b29b91279d80c10ca38a7e95c9ead1f7509817e500070e8700acb0b66ccc
description: Verify that the scope matches the update from one org to another.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Initiate the Authorize Endpoint to Verify the Updated Metadata

Verify that the scope matches the update from one org to another.

1. Copy the consumerKey from the global settings file. This value only exists in the global settings file after you deploy and retrieve the External Client App OAuth settings.
2. Paste the org’s URL and the consumer key into this URL in place of <org url> and <consumerKey>.
    
    ```
    <new org url>/services/oauth2/authorize?response_type=
    code&client_id=<consumerKey>& redirect_uri=https://www.example.com
    ```
3. To initiate the request for access, open the URL in a browser.
    
    Before Salesforce provides authorization codes, the authenticating users are asked to log in to Salesforce.
4. Sign in with the new org’s credentials.
5. The Allow access window now shows all scopes for org 1, which indicates that the scope field updated in org 3 was successfully deployed to the source org.
6. Choose Allow.
    
    You’re redirected, and an authorization code is included in the URL.