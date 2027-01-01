---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d92562953f0532ed0877b79df3d241832219905900e37947a395106d05f177fc
title: Hide Omniscript Elements (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_hide_omniscript_elements.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_hide_omniscript_elements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 621e858b0e57d764de1b1444f8e4177524cfa9a84f935988389c17b57ca7d23d
description: For the managed package runtime, hide elements and child elements using the Hide property.
products:
  - Omnistudio
release: "264"
---
# Hide Omniscript Elements (Managed Package)

For the managed package runtime, hide elements and child elements using the Hide property.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

When you hide an element in an Omniscript, Omnistudio sets the contents of the element to null in the data JSON. Consider this behavior if your Omniscript references the hidden field.

1. From the element properties panel, click **Edit as JSON**.
2. Set the `"hide"` property's value to `"true"`.
3. Exclusive to Angular Omniscripts, to enable a hidden element to be prefilled:
    1. Click the element you want to prefill with data.
    2. Check the box labeled **Available for Prefill When Hidden**.