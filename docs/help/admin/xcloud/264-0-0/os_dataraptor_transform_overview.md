---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e138eaa582a433832339777134a1411edce522d57c81183533ae16138545dbc4
title: Omnistudio Data Mapper Transform Overview (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_dataraptor_transform_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_transform_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efb5da446e6c245cf5358e6ef4e4960b90b038190185f17e3e573517966afbc6
description: For the managed package runtime, Data Mapper Transforms let you perform intermediate data transformations without reading from or writing to Salesforce. Formulas are supported.
products:
  - Omnistudio
release: "264"
---
# Omnistudio Data Mapper Transform Overview (Managed Package)

For the managed package runtime, Data Mapper Transforms let you perform intermediate data transformations without reading from or writing to Salesforce. Formulas are supported.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

- Convert JSON input to XML output, and vice versa
- Restructure input data and rename fields
- Substitute values in fields (all Data Mappers can substitute values)
- Convert data to PDF, DocuSign, or Document Template format

Data Mapper Transforms are essential for Omniscripts that must populate a DocuSign template (see [Creating a Data Mapper Interface to Map an Omniscript to DocuSign](https://help.salesforce.com/s/articleView?id=xcloud.os_populating_a_docusign_template_using_dataraptor_transform.htm&release=264.0.0&type=5 "For the managed package runtime, map Omniscript data to a DocuSign template using a Data Mapper Transform.") ) or fill fields in a PDF document (see [Creating a Data Mapper Interface to Map an Omniscript to a PDF](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_dataraptor_interface_to_map_omniscript_data_to_a_pdf.htm&release=264.0.0&type=5 "For the managed package runtime, after you create the Omniscript and upload your PDF, you must create a Data Mapper to map the information from the Omniscript to the PDF.")).

You can also transform data in many ways using Set Values components in Integration Procedures. See [Set Values for Integration Procedures (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_set_values_for_integration_procedures.htm&release=264.0.0&type=5 "For the managed package runtime, the Set Values action sets values in the data JSON of an Integration Procedure literally, using merge fields, or using formulas. This action has many uses. The example includes the most common uses.").

- **[Create an Omnistudio Data Mapper Transform (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_dataraptor_transform.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to create a Data Mapper Transform, specify its name, input and output types, and permissions.
- **[Omnistudio Data Mapper Transform Data Mappings (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_transform_data_mappings.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to map data from the input to the output, go to the Output tab. You can also handle null values, data types, caching, and list transforms.
- **[Use Quick Match to Map Data (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_use_quick_match_to_map_data.htm&release=264.0.0&type=5)**  
    For the managed package runtime, quick Match is a handy way to map input and output data in an Omnistudio Data Mapper Transform when the names match.
- **[XML in Omnistudio Data Mappers (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_xml_in_dataraptors.htm&release=264.0.0&type=5)**  
    For the managed package runtime, in addition to JSON, Data Mappers can have XML input and output. The XML format in Data Mappers is an unordered key/value, JSON-like structure.
- **[Test an Omnistudio Data Mapper Transform (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_test_a_dataraptor_transform.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you can test the input and output of a Data Mapper Transform on the Preview tab.
- **[Omnistudio Data Mapper Transform Examples (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_transform_examples.htm&release=264.0.0&type=5)**  
    For the managed package runtime, Data Mapper Transform examples demonstrate how to convert a single item into a list with one item and how to convert a list of objects to a list of values.