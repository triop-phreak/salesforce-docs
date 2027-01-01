---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1415593c05222b6a0226491b8b8f4e8f506b677cbef19a1b7ef5a83a402f5769
title: Access the Layout of the Omniscript Base Mixin (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_access_layout_of_omniscript_base_mixin_vlocity.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_access_layout_of_omniscript_base_mixin_vlocity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56fbd93dd15c1a74b7ef5916f1f10cdb8431421cdaeb45051fd33f2d2e27c961
description: For the managed package runtime, call the Layout for your Custom LWC by passing the data-omni-layout parameter to the getAttribute method.
products:
  - Omnistudio
release: "264"
---
# Access the Layout of the Omniscript Base Mixin (Managed Package)

For the managed package runtime, call the Layout for your Custom LWC by passing the data-omni-layout parameter to the `getAttribute` method.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Use this method:

```
this.getAttribute('data-omni-layout')
```