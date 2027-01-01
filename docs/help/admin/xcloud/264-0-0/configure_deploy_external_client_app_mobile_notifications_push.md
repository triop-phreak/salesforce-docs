---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8d6f2ca6d02c6b0e207a1127279879003edb61f2110563c176f9f60855d0f0a
title: Configure and Deploy the Mobile, Push Notification, or Notification Plugin with Metadata API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/configure_deploy_external_client_app_mobile_notifications_push.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.configure_deploy_external_client_app_mobile_notifications_push.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25b4c3a7c10a71c48b1b00b4ef7f06ad8f1f957f88fe19009bb343fbb492b290
description: Create settings or policies files for your external client app, then deploy the files to your external client app.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Configure and Deploy the Mobile, Push Notification, or Notification Plugin with Metadata API

Create settings or policies files for your external client app, then deploy the files to your external client app.

1. For each [metadata type](https://help.salesforce.com/s/articleView?id=xcloud.meta_mobile_notifications_push_plugins_list.htm&release=264.0.0&type=5 "Learn the metadata types available to configure an external client app’s mobile, push notification, and notification plugins with Metadata API.") that you want to create for your external client app, create an XML file with the required file suffix in the required directory location. See the Metadata API documentation for each metadata type.
2. Configure each XML file with the fields for the [metadata type](https://help.salesforce.com/s/articleView?id=xcloud.meta_mobile_notifications_push_plugins_list.htm&release=264.0.0&type=5 "Learn the metadata types available to configure an external client app’s mobile, push notification, and notification plugins with Metadata API.").
3. After you create the relevant metadata types, configure the package.xml manifest file in the project directory to reference the metadata types that you created.
    
    For example, this package.xml file references the ExtlClntAppMobileSettings and ExtlClntAppMobileConfigurablePolicies metadata types.
    
    ```xml
    <?xml version="1.0" encoding="UTF-8"?>
    <Package xmlns="http://soap.sforce.com/2006/04/metadata">
        <types>
            <members>*</members>
            <name>ExtlClntAppMobileSettings</name>
        </types>
        <types>
            <members>*</members>
            <name>ExtlClntAppMobileConfigurablePolicies</name>
        </types>
        <version>64.0</version>
    </Package>
    ```
4. To deploy the new metadata types, run this command.
    
    ```
    sf project deploy start --manifest package.xml --target-org example@example.com
    ```
5. To retrieve the deployed package.xml file, run this command.
    
    ```
    sf project retrieve start --manifest package.xml --target-org example@example.com
    ```