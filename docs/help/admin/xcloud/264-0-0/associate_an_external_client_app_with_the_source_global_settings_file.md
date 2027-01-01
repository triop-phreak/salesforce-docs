---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0675b70b6f0d3dffeb46809878519ba145704eb5a2e32316546fc7bb3e028c6
title: Associate an External Client App with the Source Org Global Settings File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/associate_an_external_client_app_with_the_source_global_settings_file.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.associate_an_external_client_app_with_the_source_global_settings_file.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 896f7fbcf886a34ebc8866ed7b16a46b7be6aee25ec785c904913452146fd6aa
description: To associate an external client app with the source org’s global settings, configure the metadata files to reference the source org and then deploy the external client app from the linked org.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Associate an External Client App with the Source Org Global Settings File

To associate an external client app with the source org’s global settings, configure the metadata files to reference the source org and then deploy the external client app from the linked org.

1. Delete OAuth settings file from org 3.
    
    ```
    sf project delete source --source-dir force-app/main/default/extlClntAppOauthSettings --target-org johndoe@example3.com
    ```
2. Retrieve metadata files from the source org.
    
    ```
    sf project retrieve start --manifest package.xml --target-org johndoe@example.com
    ```
3. Remove the global settings file in the package.xml file.
4. Deploy the configured external client app metadata in org 3.
    
    ```
    sf project deploy start –-manifest package.xml --target-org johndoe@example3.com
    ```
5. Verify that the deployment succeeds by locating three files in the external client app.
    - Header file
    - Settings file
    - Policies file

- **[Initiate the Authorize Endpoint for an Associated External Client App](https://help.salesforce.com/s/articleView?id=xcloud.initiate_the_authorize_endpoint_for_associated_external_client_app.htm&release=264.0.0&type=5)**  
    After the associated org metadata is configured to reference the developer org’s global settings file, initiate an OAuth flow to acquire an access token.