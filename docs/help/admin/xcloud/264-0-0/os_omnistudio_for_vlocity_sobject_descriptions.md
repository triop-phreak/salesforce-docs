---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbef5f6d0d88330ba40ba5ca82751fa2d48fdde7b19e11b3280592d93805141a
title: sObject Descriptions for Omnistudio for Managed Packages (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omnistudio_for_vlocity_sobject_descriptions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_for_vlocity_sobject_descriptions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4c76e516d4132aa8a702807e21caaabdbba6dce89cf560e9f974003c0605eb6
description: For the managed package runtime, review the descriptions of Omnistudio for Managed Packages sObjects, and which objects you must grant read access to so that customers can view Omnistudio components.
products:
  - Omnistudio
release: "264"
---
# sObject Descriptions for Omnistudio for Managed Packages (Managed Package)

For the managed package runtime, review the descriptions of Omnistudio for Managed Packages sObjects, and which objects you must grant read access to so that customers can view Omnistudio components.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

   
| sObject Label | sObjects API Name | Description | Read Access Required |
| --- | --- | --- | --- |
| Vlocity Card | VlocityCard\_\_c | Vlocity Cards, Flexcards | Yes |
| Vlocity Omniscript | OmniScript\_\_c | Omniscripts and Integration Procedures | Yes |
| Vlocity Omniscript Element | Element\_\_c | Omniscript elements | Yes |
| Vlocity Omniscript Compiled Definition | OmniScriptDefinition\_\_c | Compiled Omniscripts and Integration Procedures | Yes |
| Vlocity DocuSign Template | VlocityDocuSignTemplate\_\_c | DocuSign signature templates used in Omniscripts. | No |
| Vlocity Data Mapper Interface | DRBundle\_\_c | Omnistudio Data Mappers | Yes |
| Vlocity Data Mapper Map Item | DRMapItem\_\_c | Data Mapper metadata | Yes |
| Saved Omniscript | OmniScriptInstance\_\_c | Omniscript saved sessions | No |
| Vlocity DataPack Object | VlocityDataPack\_\_c | Collection of Omnistudio components and related functionality packaged for deployment from one org to another. | No |