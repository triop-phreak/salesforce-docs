---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a835771215ebcb0416722e0bf3ade5cc385137b6a62dd16785aacc64c9bbfb9
title: Manage Omniscript Data (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_manage_omniscript_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_manage_omniscript_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b7ffedbee000f971f21f9dff228309be0770ec487bd8f25f3e209b083aa36e2
description: For the managed package runtime, this section contains information on how to transform, evaluate, and set data in Omniscript. The data is maintained in an intermediate structure called the data JSON, which is visible to you, the developer, as you define the Omniscript. Data JSON is not visible to users who run the Omniscript.
products:
  - Omnistudio
release: "264"
---
# Manage Omniscript Data (Managed Package)

For the managed package runtime, this section contains information on how to transform, evaluate, and set data in Omniscript. The data is maintained in an intermediate structure called the data JSON, which is visible to you, the developer, as you define the Omniscript. Data JSON is not visible to users who run the Omniscript.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

- **[Set Values in an Omniscript (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_set_values_in_an_omniscript.htm&release=264.0.0&type=5)**  
    For the managed package runtime, use the Set Values action to set element values in subsequent steps, rename JSON nodes, create dynamic values, and concatenate data. Set Values actions use merge fields to access JSON data in other Omniscript elements.
- **[Manipulate JSON with the Send/Response Transformations Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_manipulate_json_with_the_send_response_transformations_properties.htm&release=264.0.0&type=5)**  
    For the managed package runtime, specify and transform the input and output JSON of Omniscripts or Integration Procedures with the Send and Response Transformation properties. The Send properties transform the input; the Response properties transform the output.
- **[Create Formula Fields in an Omniscript (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_formula_fields_in_an_omniscript.htm&release=264.0.0&type=5)**  
    For the managed package runtime, create expressions to set calculated values and evaluate data across multiple fields using a Formula or Aggregate element. For example, if you are accepting information for a qualifying life event you may want to create a formula that determines if the date entered for the qualifying life event is within thirty days of today's date.