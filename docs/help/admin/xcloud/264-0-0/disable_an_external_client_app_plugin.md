---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33405d7ff2ed0e071a59ed1af5a88ecd12cb5d501b6cfd48a120d5e9225373fb
title: Disable an External Client App Plugin
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/disable_an_external_client_app_plugin.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.disable_an_external_client_app_plugin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad1ab7a6266c4bf4db3d6576ca83c58a5b36b21c3b8fb7314c991c7bc5b6451d
description: To disable a plugin in an external client app, remove the policies for that plugin.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Disable an External Client App Plugin

To disable a plugin in an external client app, remove the policies for that plugin.

1. Delete the policies file from org 3.
    
    ```
    sf project delete source --source-dir force-app/main/default/extlClntAppOauthPolicies --target-org johndoe@example3.com
    ```
2. Retrieve the external client app for org 3.
    
    ```
    sf project retrieve start --source-dir force-app/main/default/extlClntAppOauthPolicies --target-org johndoe@example3.com
    ```

- **[Initiate the Authorize Endpoint to Verify a Disabled Plugin](https://help.salesforce.com/s/articleView?id=xcloud.initiate_the_authorize_endpoint_to_verify_a_disabled_plugin.htm&release=264.0.0&type=5)**  
    Attempting to initiate the Authorize endpoint after disabling a plugin results in an error.