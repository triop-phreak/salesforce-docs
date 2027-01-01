---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 161ced7f6a3b825d4839808c9a6f5a7e0c97b5b7527d14ab08426f5f3551c813
title: Data Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 494c37644460bc341f6540370fc0dd61796af0da2db211e9ac55f7ee19f7e375
description: Data ingested by all data streams is written to data lake objects (DLOs). After creating your data streams, you must associate your DLOs to data model objects (DMOs). Only mapped fields and objects with relationships can be used for Segmentation and Activation.
products:
  - Data 360
release: "264"
---
# Data Mapping

Data ingested by all data streams is written to data lake objects (DLOs). After creating your data streams, you must associate your DLOs to data model objects (DMOs). Only mapped fields and objects with relationships can be used for Segmentation and Activation.

On the Data Stream detail page or after deploying your data streams, click **Start Data Mapping**.

On the Field mapping canvas, you can see both your DLOs and target DMOs. To map one to another, click the name of a DLO and connect it to the desired DMO. For example, you can map the DLO firstname to the target First Name field using this method.

- **[Data Mapping Requirements in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_required_data_mappings.htm&release=264.0.0&type=5)**  
    Mappings and relationships are set up automatically only for data streams that are deployed through standard data bundles. However, you must ensure that the required mappings and relationships are set up properly for custom data streams.
- **[Data Mapping Best Practices](https://help.salesforce.com/s/articleView?id=data.c360_a_data_mapping_best_practices.htm&release=264.0.0&type=5)**  
    Proper data mapping in Data 360 is a key component for success. Follow some best practices for data mapping to ensure your data can be used throughout Data 360 for segmentation, insights, and identity resolution.
- **[Data Mapper Views](https://help.salesforce.com/s/articleView?id=data.c360_a_data_mapping_views.htm&release=264.0.0&type=5)**  
    Select table or visual view when mapping your data in Data 360.
- **[Data Types in Field Mappings](https://help.salesforce.com/s/articleView?id=data.c360_a_data_type_field_mappings.htm&release=264.0.0&type=5)**  
    When mapping a data lake object (DLO) to a data model object (DMO), the data types of the DLO and DMO fields must be compatible.
- **[Map Data Model Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_map_custom_data_model_objects.htm&release=264.0.0&type=5)**  
    Data mapping relates Data Lake Object (DLO) fields to Data Model Object (DMO) fields, paving the way for unifying your source data into a single standardized Customer 360 data model.
- **[Automapping](https://help.salesforce.com/s/articleView?id=data.c360_a_automapping_dlo_dmo.htm&release=264.0.0&type=5)**  
    Automapping in Data 360 maps data lake object (DLO) fields to the correct data model object (DMO) fields. When you choose a specific DMO during field mapping, Data 360 calculates and applies the field mappings. You can then make any necessary changes and save the mappings.
- **[Mapping UDLOs to UDMOs](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_map_udlo.htm&release=264.0.0&type=5)**  
    Workloads in Data 360 that consume unstructured data do so through unstructured data model objects (UDMOs). When you create a UDLO, you map it to a UDMO.
- **[Manage Data 360 Objects and Field Mappings](https://help.salesforce.com/s/articleView?id=data.c360_a_delete_data_model_object.htm&release=264.0.0&type=5)**  
    Edit or remove objects and field mappings associated with a data model object (DMO) or data lake object (DLO). Manage mappings and objects to ensure data accuracy and maintain the integrity of your data model.
- **[Delete an Unstructured Data Lake Object](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_udlo_delete.htm&release=264.0.0&type=5)**  
    You can delete unstructured data lake objects (UDLOs) at any time.
- **[Remove a Field from a Data 360 Page](https://help.salesforce.com/s/articleView?id=data.c360_a_remove_a_field_mapping_from_customer_data_platform_flexipage.htm&release=264.0.0&type=5)**  
    A FlexiPage represents the metadata associated with a Lightning page. A Lightning page is a customizable screen made up of regions containing Lightning components. A Lightning page is created only for derived data model objects (DMO) that have unified objects such as UnifiedIndividual and UnifiedAccount. You can remove a field from the Data 360 page to remove field mappings.