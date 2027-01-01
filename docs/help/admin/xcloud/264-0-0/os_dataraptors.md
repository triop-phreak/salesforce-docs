---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2db3b53e48867fe28a2a288f705b8078284211aa94a630450bf00e065d0d6a37
title: Omnistudio Data Mappers (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_dataraptors.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0727b4e56703209073080f3d7a7b4e8298295860738e2e1b112f39e91047a803
description: "For the managed package runtime, a Data Mapper is a mapping tool that enables you to read, transform, and write Salesforce data. There are four types of Data Mapper: Turbo Extract, Extract, Transform, and Load."
products:
  - Omnistudio
release: "264"
---
# Omnistudio Data Mappers (Managed Package)

For the managed package runtime, a Data Mapper is a mapping tool that enables you to read, transform, and write Salesforce data. There are four types of Data Mapper: Turbo Extract, Extract, Transform, and Load.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

- Turbo Extract: Read data from a single Salesforce object type, with support for fields from related objects. Then select the fields to include. Formulas and complex field mappings aren’t supported. See [Omnistudio Data Mapper Turbo Extract Overview (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_turbo_extract_overview.htm&release=264.0.0&type=5 "For the managed package runtime, a Data Mapper Turbo Extract retrieves data from a single Salesforce object type, with support for fields from related objects. You can filter the data and select the fields to return. Unlike a standard Data Mapper Extract, a Data Mapper Turbo Extract doesn't support formulas. There’s no Output tab, so you can't use mappings to structure the output. Custom JSON, default values, attributes, and translations aren't supported.").
- Extract: Read data from Salesforce objects and output JSON or XML with complex field mappings. Formulas are supported. See [Omnistudio Data Mapper Extract Overview (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_extract_overview.htm&release=264.0.0&type=5 "For the managed package runtime, Data Mapper Extracts read Salesforce data and return results in JSON, XML, or custom formats. You can filter the data and select the fields to return. Formulas, attributes, default values, and translations are supported. Extracts typically provide Omniscripts, Integration Procedures, and Cards with the data they require.").
- Transform: Perform intermediate data transformations without reading from or writing to Salesforce. Formulas are supported. See [Omnistudio Data Mapper Transform Overview (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_transform_overview.htm&release=264.0.0&type=5 "For the managed package runtime, Data Mapper Transforms let you perform intermediate data transformations without reading from or writing to Salesforce. Formulas are supported.").
- Load: Update Salesforce data from JSON or XML input. Formulas are supported. See [Omnistudio Data Mapper Load Overview (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_load_overview.htm&release=264.0.0&type=5 "For the managed package runtime, Data Mapper Loads accept data in JSON, XML, or custom input formats and write the data to Salesforce objects. Formulas and attributes are supported.").

Data Mappers typically supply data to Omniscripts, Integration Procedures, and Cards, and write updates from Omniscripts, Integration Procedures, and Cards to Salesforce. A typical data flow is as follows:

1. Omniscript calls Data Mapper Extract to read data from Salesforce.
2. Omniscript interacts with user to capture changed and new data.
3. Omniscript calls Data Mapper Load to write data back to Salesforce.

Both Extract and Load Data Mappers can handle [custom data formats](https://help.salesforce.com/s/articleView?id=xcloud.os_custom_input_and_output_for_dataraptors_in_omnistudio_for_vlocity.htm&release=264.0.0&type=5 "For the managed package runtime, by default, Data Mappers handle JSON and XML data. To handle other data formats, you can configure a Data Mapper to use a custom input or output that you implement is a custom class. For example, you can define a Data Mapper Transform that accepts CSV-formatted data and outputs it as JSON."). Data Mappers can access [external objects](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_external_objects.htm#) and custom metadata as well as sObjects. No special syntax or additional configuration is required.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

If you’re using releases of Vlocity before Winter 2017, download the [Data Mapper Summer '17 Manual](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/3m000000nWoW/R82ZwgCw5.KP8Nm8KC6kk2114I5QLFEaU0uS8VMcTns).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

Although Apex classes can read, write, and transform data, they take longer to create and are harder to maintain than Data Mappers. Therefore, use of Data Mappers is a best practice.

- **[Set Omnistudio Data Mappers to Use Managed Package Runtime and Objects (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_set_dms_use_managed_package_runtime_rollbackdrchanges.htm&release=264.0.0&type=5)**  
    For the managed package runtime, when the Managed Package Runtime setting and Omnistudio permission set licenses are enabled, Data Mappers use processes on the Salesforce platform. To have them use the Apex processes in the managed package runtime and custom objects, set RollbackDRChanges to true. Each setting applies to all instances of the Data Mapper component.
- **[Omnistudio Data Mapper Turbo Extract Overview (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_turbo_extract_overview.htm&release=264.0.0&type=5)**  
    For the managed package runtime, a Data Mapper Turbo Extract retrieves data from a single Salesforce object type, with support for fields from related objects. You can filter the data and select the fields to return. Unlike a standard Data Mapper Extract, a Data Mapper Turbo Extract doesn't support formulas. There’s no Output tab, so you can't use mappings to structure the output. Custom JSON, default values, attributes, and translations aren't supported.
- **[Omnistudio Data Mapper Extract Overview (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_extract_overview.htm&release=264.0.0&type=5)**  
    For the managed package runtime, Data Mapper Extracts read Salesforce data and return results in JSON, XML, or custom formats. You can filter the data and select the fields to return. Formulas, attributes, default values, and translations are supported. Extracts typically provide Omniscripts, Integration Procedures, and Cards with the data they require.
- **[Omnistudio Data Mapper Transform Overview (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_transform_overview.htm&release=264.0.0&type=5)**  
    For the managed package runtime, Data Mapper Transforms let you perform intermediate data transformations without reading from or writing to Salesforce. Formulas are supported.
- **[Omnistudio Data Mapper Load Overview (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_load_overview.htm&release=264.0.0&type=5)**  
    For the managed package runtime, Data Mapper Loads accept data in JSON, XML, or custom input formats and write the data to Salesforce objects. Formulas and attributes are supported.
- **[Omnistudio Data Mapper Best Practices (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_best_practices.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to maximize the benefits of Data Mappers, follow the best practices whenever possible.
- **[List Input for Omnistudio Data Mappers (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_list_input_for_dataraptors.htm&release=264.0.0&type=5)**  
    For the managed package runtime, Data Mappers can perform list transformations. For mapping input to output, Data Mappers require a list input in which every value is paired with a key.
- **[Use Formulas in Omnistudio Data Mappers (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_use_formulas_in_dataraptors.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to add data to the output of a Data Mapper, define _formulas_. Several types of Data Mapper (Extract, Transform, and Load) support formulas. When you define a formula, you map its output to the output JSON (for extracts and transforms) or Salesforce object field (for loads).
- **[Omnistudio Data Mapper Output Data Types (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_output_data_types.htm&release=264.0.0&type=5)**  
    For the managed package runtime, many data types can be assigned to data in the Output JSON, including boolean, currency, string, various number and list types, and date formats.
- **[Omnistudio Data Mapper Developer Features (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_developer_features.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you can call Data Mappers using Apex or a REST API. You can also use custom input and output and environment variables in Data Mappers.
- **[Omnistudio Data Mapper Administration (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_administration.htm&release=264.0.0&type=5)**  
    For the managed package runtime, Data Mappers have additional caching, security, batch, and debug settings. You can also export and deploy Data Mappers.
- **[Cache for Omnistudio Data Mappers (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_cache_for_dataraptors_and_integration_procedures.htm&release=264.0.0&type=5)**  
    For the managed package runtime, Omnistudio offers multiple caching options to improve performance and minimize unnecessary data processing in Data Mappers. The two primary user-configurable caching types are Org Cache and Session Cache, which are available in the Data Mapper designer. These caching mechanisms are part of the Salesforce Platform Cache and are implemented through Vlocity Cache in Omnistudio with managed package runtime. Each serves a distinct purpose and comes with specific configuration considerations.
- **[Security for Omnistudio Data Mappers and Integration Procedures (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_security_for_dataraptors_and_integration_procedures.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you can control access to Data Mappers and Integration Procedures using settings that reference Sharing Settings and Sharing Sets or Profiles and Permission Sets.