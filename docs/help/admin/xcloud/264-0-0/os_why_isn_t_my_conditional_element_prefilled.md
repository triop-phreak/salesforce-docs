---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1866b183c4679a5d34f9d2c850e5272ed3e5012872ca2dc83936655de8fa3d6
title: Why Isn't My Conditional Element Prefilled? (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_why_isn_t_my_conditional_element_prefilled.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_why_isn_t_my_conditional_element_prefilled.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3b7380ba92ebdf961fd2b9fedb6f0427bc03013e373e83bd6402c67cdf22206
description: For the managed package runtime, Omniscript elements that have a conditional element aren’t prefilled by default, to maximize script performance.
products:
  - Omnistudio
release: "264"
---
# Why Isn't My Conditional Element Prefilled? (Managed Package)

For the managed package runtime, Omniscript elements that have a conditional element aren’t prefilled by default, to maximize script performance.

To prefill a conditional element:

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Click the element you want to prefill.
2. Check the box labeled **Available for Prefill When Hidden**. If the Available for Prefill When Hidden checkbox doesn’t exist on the element, set the element's "accessibleInFutureSteps" property to true:
    
    1. Load the Omniscript with the conditional element.
    2. Click the Conditional element.
    3. Click **Edit as JSON**.
    4. Change the property "accessibleInFutureSteps": false to "accessibleInFutureSteps": true.
    
    ![accessibleInFutureSteps property](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/omniscript_prefill_element.png)
    
    The [LookupText.json](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/3m000000nWvw/SLx9389nZhdN9QO8ZvBYh82qiH0egjN96yn9sr8hG80) file is a sample conditional element and an Omnistudio Data Mapper Extract prefill with "accessibleInFutureSteps": true on the Employees2 element.