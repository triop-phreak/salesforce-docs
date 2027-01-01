---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e34b34dd2a495cf077946a3b9eda1c294e2eba31d3397716846ec5f891aa5d3
title: Create a New Static Resource (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_new_static_resource.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_new_static_resource.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55de8cf04dfc04829260a76ddf59f1081e8d332dd306901d6eb103c3913c73ef
description: For the managed package runtime, after you have downloaded and edited the default static resource, the next step is to bundle and upload the new static resource.
products:
  - Omnistudio
release: "264"
---
# Create a New Static Resource (Managed Package)

For the managed package runtime, after you have downloaded and edited the default static resource, the next step is to bundle and upload the new static resource.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Create a folder on your computer and place the .html file in the folder.
2. Compress the folder into a .zip or .jar file.
3. Change the file extension to .resource.
4. Go to Setup.
5. In the **Quick Find** box, type static, then select **Static Resources**.
6. Click **New**.
7. Specify a **Name**.
8. Click **Choose File**, browse for and select the file, then click **Open**.
9. Set the **Cache Control** to **Public**.
10. Click **Save**.

What’s next: [Reference a Static Resource in a Tracking Configuration (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_reference_a_static_resource_in_a_tracking_configuration.htm&release=264.0.0&type=5 "For the managed package runtime, after you create the static resource for a third-party analytics vendor, the next step is to reference it in a Web Tracking Configuration.").