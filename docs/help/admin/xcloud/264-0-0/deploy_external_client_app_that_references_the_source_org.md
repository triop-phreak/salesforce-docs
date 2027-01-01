---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0eda5bdaeeb3169ae9b881af0440c0f876e4170c15fd0fefadf94f79dac8d49d
title: Deploy an External Client App That References the Source Org’s Global OAuth Settings File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/deploy_external_client_app_that_references_the_source_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.deploy_external_client_app_that_references_the_source_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d0e4938e708a571d1fba24652ca46000ffd1aa02e123b42280172fc89bdfad0
description: Deploy an external client app on a new org, and have it reference the source org’s credentials. To configure this relationship, edit the OAuth link in the OAuth settings file and remove the reference to the global OAuth settings file in the package.xml manifest file of the new org.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Deploy an External Client App That References the Source Org’s Global OAuth Settings File

Deploy an external client app on a new org, and have it reference the source org’s credentials. To configure this relationship, edit the OAuth link in the OAuth settings file and remove the reference to the global OAuth settings file in the package.xml manifest file of the new org.

1. Open the package.xml manifest file and remove the ExtlClntAppGlobalOauthSettings type.
    
    ```
    <?xml version="1.0" encoding="UTF-8"?>
    <Package xmlns="http://soap.sforce.com/2006/04/metadata">
        <types>
            <members>*</members>
            <name>ExternalClientApplication</name>
        </types>
        <types>
            <members>*</members>
            <name>ExtlClntAppOauthSettings</name>
        </types>
        <types>
            <members>*</members>
            <name>ExtlClntAppOauthConfigurablePolicies</name>
        </types>
        <version>58.0</version>
    </Package>
    ```
2. Verify that the OAuth link in the OAuth settings file has the same value in both org 1 and org 2: \[Org1\_ID\]:\[Org1\_Consumer\_ID\]
3. Deploy the changes to org 2.
    
    ```
    sf project deploy start --manifest package.xml --target-org johndoe@example2.com
    ```
    
    When the deployment succeeds, only three files are in the external client app: a header file, a settings file, and a policies file.

- **[Initiate the Authorize Endpoint for the Linked Org](https://help.salesforce.com/s/articleView?id=xcloud.initiate_the_authorize_endpoint_for_the_linked_org.htm&release=264.0.0&type=5)**  
    After org 2 is configured to reference org 1’s global settings file, initiate an OAuth flow to acquire an access token.