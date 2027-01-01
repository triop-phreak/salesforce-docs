---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3f827951bbab38932f5cfc9930f009d1a5d3c57271a76c7ff6864d093f715bb
title: Make Remote Calls from Lightning Web Components using the LWC Omniscript Action Framework (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_make_remote_calls_from_lightning_web_components_using_the_lwc_omniscript_action_framework.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_make_remote_calls_from_lightning_web_components_using_the_lwc_omniscript_action_framework.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54b9c3b07339b136b01c75583ce24fee6b0918d6edcfced123d8e7dd9daec47f
description: For the managed package runtime, beginning with Vlocity Insurance and Health Winter '20 and Vlocity CME Winter '20, LWC Omniscripts make remote calls using a new action framework built with JavaScript classes. The Action framework is available to all custom LWCs in your Salesforce org. Enable an LWC to make remote calls using specific functionalities by importing the Common Action Utility class into the LWC.
products:
  - Omnistudio
release: "264"
---
# Make Remote Calls from Lightning Web Components using the LWC Omniscript Action Framework (Managed Package)

For the managed package runtime, beginning with Vlocity Insurance and Health Winter '20 and Vlocity CME Winter '20, LWC Omniscripts make remote calls using a new action framework built with JavaScript classes. The Action framework is available to all custom LWCs in your Salesforce org. Enable an LWC to make remote calls using specific functionalities by importing the **Common Action Utility** class into the LWC.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note Custom LWCs extending the Omniscript Base Mixin must use the **omniRemoteCall()** function.

This generic framework flow diagram illustrates the order that the Common Action Utility methods execute:

![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lwc_generic_action_framework.png)

- **[Requirements for Lightning Web Components Compatibility with Vlocity Lightning Web Components (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_req_lwc_compatible_Vlocity_lwc_vlocity.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to make the custom Lightning web component compatible with Vlocity Lightning web components, you must set two metadata tags in your XML configuration file.
- **[Best Practice for Making Remote Calls (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_best_practice_remote_calls_lwc_vlocity.htm&release=264.0.0&type=5)**  
    For the managed package runtime, when making remote calls, start the flow with the `executeAction` method. Do not start the flow with the `invokeAction` method. To standardize the action flow and use the built-in logic of the action framework, Vlocity recommends that all action flows begin with `executeAction`.
- **[Common Action Utility for Remote Calls (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_common_action_utility_remote_calls_vlocity.htm&release=264.0.0&type=5)**  
    For the managed package runtime, make remote calls from any custom LWC using the Common Action Utility. The Common Action Utility relies on the Vlocity Action Framework to make remote calls without the dependency of a strict Omniscript data structure.