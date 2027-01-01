---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0bd11754f143132e30531e5295955a80429e88bcad90b96141945a9dba32f110
title: Data Pack Key (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_build_tool_vlocitydatapackkey.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_build_tool_vlocitydatapackkey.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cda82e46daee76718e474a51654340e3177185bc01009ea0226e4a39667fba42
description: For the managed package runtime, each data pack has a data pack key that represents its unique name in the data pack system. After a data pack is exported, the data pack key matches the folder name of the data pack.
products:
  - Omnistudio
release: "264"
---
# Data Pack Key (Managed Package)

For the managed package runtime, each data pack has a data pack key that represents its unique name in the data pack system. After a data pack is exported, the data pack key matches the folder name of the data pack.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

For Product2 data packs, the data pack key is built using vlocity\_namespace\_\_GlobalKey\_\_c. Given the Product2:

```
{
    "%vlocity_namespace%__GlobalKey__c": "7e0b4fa5-4290-d439-ba96-f1a1c3708b0b",
    "Family": "Phones",
    "IsActive": true,
    "Name": "iPhone 6s Plus",
    "VlocityDataPackType": "SObject",
    "VlocityRecordSObjectType": "Product2"
}
```

The data pack key is `Product2/7e0b4fa5-4290-d439-ba96-f1a1c3708b0b`. It’s also the folder name of the Product2 data pack. The GlobalKey\_\_c of the Product2 must be a unique field, and folders must have unique names.

Here’s an example of an iPhone 6s Plus Product2 data pack in its folder with the same data pack key.

![A folder structure for a data pack that shows folders with key numbers. One is expanded to show examples of iPhone 6s Plus listings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/os_build_tool_VlocityDataPackKey_iphone.png)