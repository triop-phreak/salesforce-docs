---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f89ff765be11bd46f4d287b3d27846e868a19a375985b2e5091edfb36556c01
title: Retrieval of Custom Component Data from an Omniscript (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_retrieve_custom_component_data_from_omniscript_vlocity.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_retrieve_custom_component_data_from_omniscript_vlocity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f680a8f8e34deeaeaa2d767e44216ca4053e1f0eb382c4277cba34d86f6d3a4
description: For the managed package runtime, use the omniGetSaveState() function to retrieve custom component data from an Omniscript.
products:
  - Omnistudio
release: "264"
---
# Retrieval of Custom Component Data from an Omniscript (Managed Package)

For the managed package runtime, use the `omniGetSaveState()` function to retrieve custom component data from an Omniscript.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

`omniGetSaveState(key)`: The omniGetSaveState accepts a key as an optional argument. If a key is not sent, the key defaults to the name of the custom component. The key stores the data from the `omniSaveState()` function.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_example.png)

Example

With a key argument:

```
let key = 'customLwcKey';
const state = this.omniGetSaveState(key);
```

With no key:

```
// assumes the data is inside of the same custom component
const state = this.omniGetSaveState() 
```