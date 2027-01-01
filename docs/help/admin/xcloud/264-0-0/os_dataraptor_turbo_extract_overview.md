---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 703d2b66a08dc5762c155e5cd7e94577360f82d6e3227e9c46634b4137ab2427
title: Omnistudio Data Mapper Turbo Extract Overview (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_dataraptor_turbo_extract_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_turbo_extract_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d0706d10a28d5b0ba89e153ae4a6aff1eff713e7bf2381d1fdf610d945508c1
description: For the managed package runtime, a Data Mapper Turbo Extract retrieves data from a single Salesforce object type, with support for fields from related objects. You can filter the data and select the fields to return. Unlike a standard Data Mapper Extract, a Data Mapper Turbo Extract doesn't support formulas. There’s no Output tab, so you can't use mappings to structure the output. Custom JSON, default values, attributes, and translations aren't supported.
products:
  - Omnistudio
release: "264"
---
# Omnistudio Data Mapper Turbo Extract Overview (Managed Package)

For the managed package runtime, a Data Mapper Turbo Extract retrieves data from a single Salesforce object type, with support for fields from related objects. You can filter the data and select the fields to return. Unlike a standard Data Mapper Extract, a Data Mapper Turbo Extract doesn't support formulas. There’s no Output tab, so you can't use mappings to structure the output. Custom JSON, default values, attributes, and translations aren't supported.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

A Data Mapper Turbo Extract has two advantages over a standard Data Mapper Extract:

- Simpler configuration
- Better performance at runtime

- **[Create an Omnistudio Data Mapper Turbo Extract (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_dataraptor_turbo_extract.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to create a Data Mapper Turbo Extract, specify its name, input and output types, and permissions.
- **[Configure an Omnistudio Data Mapper Turbo Extract (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_a_dataraptor_turbo_extract.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to configure a Data Mapper Turbo Extract, specify the object type, filters, fields to extract, and options.
- **[Related Object Fields in Omnistudio Data Mapper Turbo Extracts (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_related_object_fields_in_dataraptor_turbo_extracts.htm&release=264.0.0&type=5)**  
    For the managed package runtime, although a Data Mapper Turbo Extract retrieves from a single object type, you can select specific fields in related objects.
- **[Test an Omnistudio Data Mapper Turbo Extract (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_test_a_dataraptor_turbo_extract.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you can test the input and output of a Data Mapper Turbo Extract on the Preview tab.
- **[Create an Omnistudio Data Mapper Turbo Extract Example (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_dataraptor_turbo_extract_example.htm&release=264.0.0&type=5)**  
    For the managed package runtime, a Data Mapper Turbo Extract retrieves Contacts for an Account having the specified Id.