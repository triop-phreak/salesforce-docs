---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5713988f99d65d06d3f7f530674e700becc04ff3b3532f3f43bb5f12c049cdf
title: Setting Up and Configuring Adobe Experience Manager to use with Omniscript (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_setting_up_and_configuring_adobe_experience_manager_to_use_with_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_setting_up_and_configuring_adobe_experience_manager_to_use_with_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 385da6c27a4db047d42ab33311e092219caefb3c6017a02282d74a5633213037
description: For the managed package runtime, Omniscript can be deployed to the web using Adobe Experience Manager.
products:
  - Omnistudio
release: "264"
---
# Setting Up and Configuring Adobe Experience Manager to use with Omniscript (Managed Package)

For the managed package runtime, Omniscript can be deployed to the web using Adobe Experience Manager.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

See the instructions below on how to configure AEM:

1. Log in to the computer hosting your AEM server. If your server is hosted on another computer, log in to it via Remote Desktop.
2. In Salesforce, visit the Static Resources page and download the **vlocityomniaem.resource** resource. Rename the file to .zip and extract it to a new directory.
3. There are two packages in this folder:
    
    1. omniscript-core: Contains the core business logic and styles for Omniscript as well as a Universal page that can be configured for use with any OAuth2.0 configuration.
    2. omniscript-demo: Contains several sample alternative deployments of Omniscript, One which uses an OAuth pop out for script specific authentication, one and which uses constant configuration on the Omniscript component.
4. If you have a non-standard deployment of AEM, you can configure the package by editing the POM.xml to reflect your instance and login information.
5. Access [CRXDE Lite](https://docs.adobe.com/docs/en/aem/6-3/develop/dev-tools/developing-with-crxde-lite.html#Getting%20Started%20with%20CRXDE%20Lite) and click the Packages icon to open the Package Manager page.
6. From Windows, open a command-line interfacesuch as Cygwin, Command Prompt, or PowerShell.
7. Through the command-line interface, navigate to the directory where you saved the static resource downloaded in step two.
8. Navigate to the omniscript-core file and run the following command: `mvn -P autoInstallPackage clean install`. This will take a few minutes as the package is built, deployed to and installed on your configured AEM instance.
9. Navigate to the omniscript-demo file and run the following command: `mvn -P autoInstallPackage clean install`.
10. Verify by going back to CRXDE and clicking on the second icon button in the top bar. This will bring you to the Package Manager and will show your installed packages.
11. From CRXDE, navigate to apps/vloc/clientlibs/ooutCustom/js
12. Copy the sample\_custom\_setting.js file and rename the copy to custom\_setting.js.
13. (Optional) In custom\_setting.js change the namespace and consumer key.
    
    `var CONNECTED_APP_CONSUMER_KEY = 'AppKey';`
    
    `var SFDC_NAMESPACE = 'vlocity_package_namespace';`

What’s next: [Connecting Salesforce Cloud Services with Adobe Experience Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_connecting_salesforce_cloud_services_with_adobe_experience_manager.htm&release=264.0.0&type=5 "For the managed package runtime, after setting up and configuring Adobe Experience Manager to use with Omniscript, connect AEM to Salesforce.").