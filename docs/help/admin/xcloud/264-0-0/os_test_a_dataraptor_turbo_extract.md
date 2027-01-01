---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c22d42bb506d9a056aa470ee94129eee2130e9a3f1d2d1b6a829687ddf622d2c
title: Test an Omnistudio Data Mapper Turbo Extract (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_test_a_dataraptor_turbo_extract.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_test_a_dataraptor_turbo_extract.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cadf3d86edfca248aaf56d5ff19cc176ae75e120776fa3ed49c7ffaee4d6c87d
description: For the managed package runtime, you can test the input and output of a Data Mapper Turbo Extract on the Preview tab.
products:
  - Omnistudio
release: "264"
---
# Test an Omnistudio Data Mapper Turbo Extract (Managed Package)

For the managed package runtime, you can test the input and output of a Data Mapper Turbo Extract on the Preview tab.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Go to the Preview tab.
2. Specify Key/Value pairs in the Input Parameters panel.
    
    As an alternative, you can click **Edit as JSON** and specify the input in JSON format.
3. To observe the effects of caching when testing the Data Mapper Turbo Extract, deselect the **Ignore Cache** checkbox. See [Cache for Omnistudio Data Mappers (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_cache_for_dataraptors_and_integration_procedures.htm&release=264.0.0&type=5 "For the managed package runtime, Omnistudio offers multiple caching options to improve performance and minimize unnecessary data processing in Data Mappers. The two primary user-configurable caching types are Org Cache and Session Cache, which are available in the Data Mapper designer. These caching mechanisms are part of the Salesforce Platform Cache and are implemented through Vlocity Cache in Omnistudio with managed package runtime. Each serves a distinct purpose and comes with specific configuration considerations.").
4. Click **Execute**.

The Response panel displays the resulting data, and the Debug Log panel displays the results of the Salesforce queries issued by the Data Mapper.

For example, if the Data Mapper filters Accounts based on an Id, a Key/Value pair like this lets you test the Data Mapper using a specific Account Id.

![Under Input Parameters, the Key is Id and the Value is an object Id.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/extracting_data_from_salesforce_8.png)