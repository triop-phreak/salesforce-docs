---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a19a22e252aeeb940c4d51296c72b42e88c2c0cc88e23d3aae11924fe1d45fe9
title: Omnistudio Data Mapper Basics (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_dataraptor_basics.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_basics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2e6a420df33135f14423fdbaedf2cf65acfb930129faffe8011b8a59b420e6e
description: "For the managed package runtime, a Data Mapper moves Salesforce data into and out of applications. There are four types: Extract, Turbo Extract, Transform, and Load. Data Mappers enable you to read and write data to and from your Salesforce org."
products:
  - Omnistudio
release: "264"
---
# Omnistudio Data Mapper Basics (Managed Package)

For the managed package runtime, a Data Mapper moves Salesforce data into and out of applications. There are four types: Extract, Turbo Extract, Transform, and Load. Data Mappers enable you to read and write data to and from your Salesforce org.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

With Data Mapper:

- No coding is required because it abstracts queries.
- Any Data Mapper can be saved, exported, and reused.

Data Mapper's transform feature modifies values by using formulas and functions. For example, formulas and functions can:

- Convert JSON input to XML output, and XML output to JSON input.
- Restructure the input data and rename fields.
- Substitute values in fields.