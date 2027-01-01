---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e80329ea669ac638fced0d2670019d43b0075bd1a6b2946cba4c9e303187138
title: Matching Keys for Custom Data Models (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_build_tool_matching_keys_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_build_tool_matching_keys_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 588737763cbc65e3a474f0b3765c7daf201131b79bc04763c5640d75ecfa55c9
description: For the managed package runtime, data packs use a custom metadata object called a Vlocity Matching Key to define the uniqueness of any SObject.
products:
  - Omnistudio
release: "264"
---
# Matching Keys for Custom Data Models (Managed Package)

For the managed package runtime, data packs use a custom metadata object called a Vlocity Matching Key to define the uniqueness of any SObject.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

For Example, a Product2 in data packs is unique by the vlocity\_namespace\_\_GlobalKey\_\_c field by default. If your org has a different field that is used for uniqueness like ProductCode, you can override this matching key, and use your unique field instead.

- **[Creating Custom Matching Keys (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_build_tool_create_custom_matching_keys.htm&release=264.0.0&type=5)**  
    For the managed package runtime, Vlocity Matching Keys are a custom metadata type in Salesforce. Vlocity matching keys contain seven fields
- **[Matching Key by Object API (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_build_tool_matching_keys_by_api.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you can find the matching key fields by the Object API.
- **[Command Line API (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_build_tool_commandline_api.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the command line API can also return JSON formatted output and accept some inputs as JSON.
- **[Overriding Data Pack Settings (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_build_tool_override_datapack_settings.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you can change the settings that are used to define the behavior of each data pack that is imported, deployed, and written to the files.
- **[Using the Omnistudio Build Tool with OmniOut (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_build_tool_omniout.htm&release=264.0.0&type=5)**  
    For the managed package runtime, if you use OmniOut, follow these instructions.