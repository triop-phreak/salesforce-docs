---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb97e862a821c87261b40805831180ca63a2b3516062530acc11841808e6ff0f
title: Deploying the Cards Framework to a Heroku Web Server (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_deploying_the_cards_framework_to_a_heroku_web_server.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_deploying_the_cards_framework_to_a_heroku_web_server.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c98f5287a9b0237b77ba1d53db0948a602fda3d2754956ee4d3eab90ad90de6
description: For the managed package runtime, this topic assumes you have a Heroku server deployed and know how to upload resources to it using development tools such as FTP and Git. It also assumes that you understand AngularJS and HTML5.
products:
  - Omnistudio
release: "264"
---
# Deploying the Cards Framework to a Heroku Web Server (Managed Package)

For the managed package runtime, this topic assumes you have a Heroku server deployed and know how to upload resources to it using development tools such as FTP and Git. It also assumes that you understand AngularJS and HTML5.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Upload the following resources from your org to your deployment server. See [Cards Framework Required Resources](https://help.salesforce.com/s/articleView?id=xcloud.os_cards_framework_required_resources.htm&release=264.0.0&type=5 "For the managed package runtime, for Angular components, when implementing the CardFramework in your custom page, you must include these resources, in the order given.").
    
    - `vlocity_core_assets.js`
    - `$Resource.angular_strap_bundle_1_6`
    - `$Resource.SldsAngular.js`
    - `$Resource.cardframework_core_assets , '/latest/cardframework_assets.js'`
    - `$Resource.cardframework_core_assets , '/latest/cardframework.js'`
2. Add the downloaded resources either to your `index.html` file or in the page that will use Vlocity Cards:
    
    ```
    <script type="text/javascript" src="js/cards/vlocity_core_assets.js"></script>
    <script type="text/javascript" src="js/cards/CardFramework_Assets.js"></script>
    <script type="text/javascript" src="js/cards/SldsAngular.js"></script>
    <script type="text/javascript" src="js/cards/CardFramework.js"></script>
    ```
3. Inject the `vlocity` and `CardFramework` modules into your Angular app. This example shows an optional [ForceNG](https://github.com/ccoenraets/forceng) for connection to Salesforce.
    
    ```
    var app = angular.module('miniApp', ["forceng", 'vlocity', 'CardFramework']);
    ```
4. Optionally, you can set up a connected app.
    
    1. Make sure the Callback URL is set with your application. See [Create a Connected App](https://help.salesforce.com/articleView?id=connected_app_create.htm&type=5&language=en_US) in the Salesforce Help.
    2. Setup an OAuth Connection to Salesforce from JavaScript using forceNG.
        
        ```
        app.run(function(force) {
        force.init({
        proxyURL: 'https://omniproxy.herokuapp.com'
        });
        
        force.login().then(
        function (oAuth) {
        /* all logged in /*
        $rootScope.showCards = true;
        });
        });
        ```
5. Load the layouts, cards and templates, depending on your connection to Salesforce.
    
    - With a Salesforce connection, reference the layouts inside your application, like you would inside the org:
        
        ```
        <vloc-layout layout-name="myLayout"><vloc-layout>
        ```
        
        Once the connection is made, the framework fetches the required metadata.
    - Without a Salesforce connection, preload multiple components and cache them so you can reference all layouts, cards, and templates included in the sideloaded DataPack:
        
        ```
        $http.get('datapacks/myDatapack.json').then(function(data) {
        /* call the service to sideload DataPack components */
        configService.loadCardframeworkDefinitions(data).then(function(result) {
        $rootScope.showCards = true;
        }, function(err) {
        console.log('err ',err);
        });
        });
        ```
    - Without a Salesforce connection, use REST or Sample data sources. Only Custom Actions are supported and components must be sideloaded from a data pack using the `configService.loadCardFrameworkDefinitions`.