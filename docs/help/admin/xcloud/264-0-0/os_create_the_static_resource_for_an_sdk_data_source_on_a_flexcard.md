---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a6473a9d16f9109a971a3ffe57c2ee3b8fcdc2194b2a01e9768dfdd3e41d923
title: Create the Static Resource for an SDK Data Source on a Flexcard (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_the_static_resource_for_an_sdk_data_source_on_a_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_static_resource_for_an_sdk_data_source_on_a_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efb575b8228f4f0ff1c58f2c96d57a043c76efeb4f7a4cdb58fb0e48fe8ab1ef
description: For the managed package runtime, before you configure an SDK as a data source for your Flexcard, you need to add or create a static resource named OmniStudioActionRegistry that contains the configuration of the SDK that you want to use as a datasource in the Flexcard. The Flexcard looks for a file with that name in the static resource.
products:
  - Omnistudio
release: "264"
---
# Create the Static Resource for an SDK Data Source on a Flexcard (Managed Package)

For the managed package runtime, before you configure an SDK as a data source for your Flexcard, you need to add or create a static resource named OmniStudioActionRegistry that contains the configuration of the SDK that you want to use as a datasource in the Flexcard. The Flexcard looks for a file with that name in the static resource.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

See [Flexcard SDK Data Source (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcard_sdk_data_source.htm&release=264.0.0&type=5 "For the managed package runtime, you can use a SDK, such as the Salesforce Industries Digital Commerce SDK, which contains all the business logic necessary for your application and reuse that business logic in other applications. This allows you to focus on creating the UI for an application without needing to call an API and process the API response. You only need to call the method of the SDK and the SDK calls the API. The SDK gets the API response, parses that response, then gives it back to the client. The client then consumes the SDK response in the UI so you can design your Flexcard based on the response you receive.").

1. To upload the SDK file to your org, see [Create a new static resource](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_resources_create.htm).
    
    ![FlexCard static resources](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/card_staticresource.png)
    
    If you're a first time user, create a file named OmniStudioActionRegistry with the below JSON schema and then upload it to static resource.
    
    ```
    [{
        "type": "SDK",
        "name" : "SDK",
        "description" : "This JS SDK is intended to be used on client side for interacting with API",
        "value": {
            "sdkObject": "datasource",
            "sdkPath": "/latest/datasource/datasource.sdk.js",
            "staticResourceName": "vlocitysdk",
            "inputMap": {},
            "resultVar": ""
        },
        "orderBy": {
          "name": "",
          "isReverse": false
        },
        "contextVariables": []
      },{
        "type": "SDK",
        "name" : "UPC JS SDK",
        "description" : "This JS SDK is intended to be used on client side for interacting with V3 API",
        "value": {
            "sdkObject": "productconsole",
            "sdkPath": "/latest/productconsole/productconsole.sdk.js",
            "staticResourceName": "vlocityupcsdk",
            "inputMap": {},
            "resultVar": ""
        },
        "orderBy": {
          "name": "",
          "isReverse": false
        },
        "contextVariables": []
      },
      {
        "type": "SDK",
        "name" : "Digitalcommerce JS SDK",
        "description" : "This JS SDK is intended to be used on client side for interacting with V3 API",
        "value": {
            "sdkObject": "digitalcommerce",
            "sdkPath": "/latest/digitalcommerce/digitalcommerce.sdk.js",
            "staticResourceName": "vlocitydcsdk",
            "inputMap": {},
            "resultVar": ""
        },
        "orderBy": {
          "name": "",
          "isReverse": false
        },
        "contextVariables": []
      },
      {
        "type": "SDK",
        "name" : "b2b JS SDK",
        "description" : "This JS SDK is intended to be used on client side for interacting with API",
        "value": {
            "sdkObject": "b2bexpress",
            "sdkPath": "/latest/b2bexpress/b2bexpress.sdk.js",
            "staticResourceName": "vlocityb2bexpresssdk",
            "inputMap": {},
            "resultVar": ""
        },
        "orderBy": {
          "name": "",
          "isReverse": false
        },
        "contextVariables": []
      },{
        "type": "SDK",
        "name" : "datasource SDK",
        "description" : "This JS SDK is intended to be used on client side for interacting with API",
        "value": {
            "sdkObject": "datasource",
            "sdkPath": "/latest/datasource/datasource.sdk.js",
            "staticResourceName": "vlocitysdk",
            "inputMap": {},
            "resultVar": ""
        },
        "orderBy": {
          "name": "",
          "isReverse": false
        },
        "contextVariables": []
      }
    ]
    ```
    
    You can add new sections to this file with an array of objects. Each section in the Registry.json file appears as an available option for the SDK in the UI. You can change the value for any of the parameters in each section, such as `type`, `name`, and `description`. The `value` parameter has additional properties such as `sdkPath`, `sdkObject`, and `staticResourceName`. These parameters and values contain information about the SDK that you want to expose. Once the SDK is loaded, it exposes the `sdkObject` as the primary access point to the SDK.
2. Ensure **Cache Control** is set to Public.
3. Click Save.

What’s next: Store SDK configurations in your org. See [Configure an SDK Data Source on a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_an_sdk_data_source_on_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, configure a data source to use methods from an SDK to provide the data for a Flexcard. An SDK allows you to call multiple data sources, reuse business logic, and control which fields appear on your Flexcard.").