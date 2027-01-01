---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad51791dd772da7aca390335442c69f117d3856781ed71062eb3947362be7ca0
title: Create an Omnistudio Data Mapper Transform (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_dataraptor_transform.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_dataraptor_transform.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64fbc3fb1a32e2cebd726591ff26956b8534bc4334e795fd1043f52a2521504b
description: For the managed package runtime, to create a Data Mapper Transform, specify its name, input and output types, and permissions.
products:
  - Omnistudio
release: "264"
---
# Create an Omnistudio Data Mapper Transform (Managed Package)

For the managed package runtime, to create a Data Mapper Transform, specify its name, input and output types, and permissions.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Go to the Data Mapper Designer tab and click New. The Create: Data Mapper Interface dialog is displayed.
2. Specify configuration settings as follows:
    
    - Data Mapper Interface Name — Descriptive name, displayed on the Data Mapper Designer tab's list of Data Mappers.
    - Interface Type — Transform
    - Input Type — JSON (for Omniscripts), XML or Custom
    - Output Type — JSON (for Omniscripts), XML, PDF, DocuSign, Document Template, or Custom
    - Required Permission — If specified, this setting limits who can run this Integration Procedure. Specify a comma-separated list of custom permission names.
    - Description — Optional high-level overview of the Data Mapper.
3. Click Save. The Transforms tab of the designer page is displayed.

What’s next: [Omnistudio Data Mapper Transform Data Mappings (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_transform_data_mappings.htm&release=264.0.0&type=5 "For the managed package runtime, to map data from the input to the output, go to the Output tab. You can also handle null values, data types, caching, and list transforms.").