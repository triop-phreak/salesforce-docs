---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 434dffbb81bda251da859039246c84461a0702ffed19ca07a69ebf6eb1d25ebe
title: Create a Connection Object in OmniOut for Flexcards (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_connection_object_in_omniout_for_flexcards.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_connection_object_in_omniout_for_flexcards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2dd570c2ff87e2e37ee3489a607dcdeefbbd3d36453085efe28c8b8164d9bee
description: For the managed package runtime, send and receive data to and from Salesforce by creating a connection object. A connection object must be present for every type of connection, including when a proxy is present. The connection object exposes the instance URL, namespace, and request function.
products:
  - Omnistudio
release: "264"
---
# Create a Connection Object in OmniOut for Flexcards (Managed Package)

For the managed package runtime, send and receive data to and from Salesforce by creating a connection object. A connection object must be present for every type of connection, including when a proxy is present. The connection object exposes the instance URL, namespace, and request function.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

If your OmniOut project has Omniscripts only, or Omniscripts and Flexcards, create an event handler to pass the connection object after receiving OmniOut's **omnioutcomponentready** event. See [Create a Connection Object in OmniOut (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_connection_object_in_omniout.htm&release=264.0.0&type=5 "For the managed package runtime, send and receive data to and from Salesforce by creating a connection object. A connection object must be present for every type of connection, including when a proxy is present. The connection object exposes the instance URL, namespace, and request function.").

If your OmniOut project has Flexcards, you must use the **initializeDatasourceSdk** method to connect your app. Follow the directions on this page.

The template on this page is an example that developers can use for reference material when building a connection.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

The connection process is unique to each application and must be done outside the scope of OmniOut.

Before You Begin

Add the OmniOut project to your application. See [Move OmniOut into Your App (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_move_omniout_into_your_app.htm&release=264.0.0&type=5 "For the managed package runtime, generate a compiled dist folder to move OmniOut into your app project before deploying your app to a content management system.").

1. In the **./src/index.js** file, create a connection object:
    
    **Example Connection Object**
    
    ```
    import { initializeDatasourceSdk } from "c/sdkUtility";
    import { setConnection } from 'c/omniscriptConnection';
    
    function JSForceConnectionExample() {
    
    const connection = new jsforce.Connection({
    
    accessToken: '<access_toekn>',
    
    instanceUrl: '<instance_url>'
    
    });
    
    this.namespace = '<namespace>';
    
    this.request = request;
    
    this.instanceUrl = connection.instanceUrl;
    
    function request(url, data) {
    
    return connection.requestPost(url, data);
    
    }
    
    }
    
    function setMyConnection() {
    
    const connection = new JSForceConnectionExample();
    
    initializeDatasourceSdk({
    
    jsforceConnection: connection,
    
    instanceUrl: connection.instanceUrl,
    
    namespace: connection.namespace
    
    });
    
    setConnection(connection);
    
    }
    ```
2. Configure additional connection options outside of OmniOut.