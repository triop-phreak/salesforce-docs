---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ee537ea7624f11054f4e618e3c172e2086fdd1828d5543c24037ec9c184e582
title: Create the Apex Code for the Custom Function (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_the_apex_code_for_the_custom_function.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_apex_code_for_the_custom_function.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f12f33bbe91794e3742ac6e795f065d8632d168283b8acbc7c09b61451918306
description: For the managed package runtime, to implement a custom function, define an Apex class and add a method to the class that contains the function logic.
products:
  - Omnistudio
release: "264"
---
# Create the Apex Code for the Custom Function (Managed Package)

For the managed package runtime, to implement a custom function, define an Apex class and add a method to the class that contains the function logic.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Go to Setup.
2. In the Quick Find box, enter apex.
3. Click **Apex Classes**.
4. Note the **Namespace Prefix** in use under the **Version Settings** tab (for example, vlocity\_cmt).
5. Click **New**.
6. Enter the Apex code in the Apex Class tab.
7. Click **Save**.