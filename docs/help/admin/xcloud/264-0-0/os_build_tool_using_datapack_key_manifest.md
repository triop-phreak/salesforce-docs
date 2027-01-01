---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2932aa8cc2c0bbfdf163e4f04bf5b851be7eadc3da8f9c3f36f7aad95c0aba31
title: Using the Data Pack Key in the Manifest (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_build_tool_using_datapack_key_manifest.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_build_tool_using_datapack_key_manifest.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f7292d7d279ac9ac07a720c4abf332e4e0e0a8d400df6e7636c4a80ee5a0081
description: For the managed package runtime, add the data pack key to the manifest of the job file to drive export of this product along with all its dependencies.
products:
  - Omnistudio
release: "264"
---
# Using the Data Pack Key in the Manifest (Managed Package)

For the managed package runtime, add the data pack key to the manifest of the job file to drive export of this product along with all its dependencies.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

```
projectPath: .
manifest:
- Product2/7e0b4fa5-4290-d439-ba96-f1a1c3708b0b
```

You can see all the available data pack keys for your manifest by running the `vlocity packGetAllAvailableExports --nojob` command.

This command creates the file VlocityBuildLog.yaml, which saves all the results in a format that you can move to your job file.

```
manifest:
  - AttributeCategory/CLOUD_SERVICES
  - AttributeCategory/MOBILE_HANDSET
  - AttributeCategory/INTERNET
  - AttributeCategory/MOBILE_CONTRACT
  - AttributeCategory/MOBILE_TRADE_IN
  - AttributeCategory/SIM_CARD
  - AttributeCategory/WATCH
  - CalculationMatrix/AgeRating
  - DataRaptor/Billing Import Bundle
```