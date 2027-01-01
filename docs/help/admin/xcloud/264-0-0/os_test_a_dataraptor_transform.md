---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5f408773f7b308a22e4f424fb87caad0769a309f1d25b22799034021fbf58af
title: Test an Omnistudio Data Mapper Transform (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_test_a_dataraptor_transform.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_test_a_dataraptor_transform.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac8cb939636dd83ff0c303fb97b5bdb9570bfe4102bf06c2166badc9d14c8bec
description: For the managed package runtime, you can test the input and output of a Data Mapper Transform on the Preview tab.
products:
  - Omnistudio
release: "264"
---
# Test an Omnistudio Data Mapper Transform (Managed Package)

For the managed package runtime, you can test the input and output of a Data Mapper Transform on the Preview tab.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Go to the Preview tab.
2. Specify JSON or XML input in the Input panel.
3. To observe the effects of caching when testing the Data Mapper Transform, deselect the **Ignore Cache** checkbox. See [Cache for Omnistudio Data Mappers (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_cache_for_dataraptors_and_integration_procedures.htm&release=264.0.0&type=5 "For the managed package runtime, Omnistudio offers multiple caching options to improve performance and minimize unnecessary data processing in Data Mappers. The two primary user-configurable caching types are Org Cache and Session Cache, which are available in the Data Mapper designer. These caching mechanisms are part of the Salesforce Platform Cache and are implemented through Vlocity Cache in Omnistudio with managed package runtime. Each serves a distinct purpose and comes with specific configuration considerations.").
4. Click **Execute**. The Response panel displays the resulting data.