---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16439e45fa33f9e7ef1674a2ab35bff082bc2d67b6d05ff8233d3a3fa4affd2c
title: Initiate the Authorize Endpoint to Verify a Disabled Plugin
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/initiate_the_authorize_endpoint_to_verify_a_disabled_plugin.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.initiate_the_authorize_endpoint_to_verify_a_disabled_plugin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7dcf6304f580cec395138817e965a62d76239c9dae342bfa7aed3ecdc6186173
description: Attempting to initiate the Authorize endpoint after disabling a plugin results in an error.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Initiate the Authorize Endpoint to Verify a Disabled Plugin

Attempting to initiate the Authorize endpoint after disabling a plugin results in an error.

1. Copy the consumerKey from the global settings file. This value only exists in the global settings file after you deploy and retrieve the External Client App OAuth settings.
2. Paste the org’s URL and the consumer key into this URL in place of <org url> and <consumerKey>.
    
    ```
    <new org url>/services/oauth2/authorize?response_type=
    code&client_id=<consumerKey>& redirect_uri=https://www.example.com
    ```
3. To initiate the request for access, open the URL in a browser.
4. Verify that the browser shows an OAUTH\_POLICY\_NOT\_FOUND error.