---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4205d9aee34516c8d786fed233dc406550ec363c02a85554aa41b12537e1c7d
title: Model Data in Data 360
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/c360dm-model-data.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-model-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 594a4d515db3df4fd007e574937764ef24f320ecbf4cec3c8edd0461b215b036
products:
  - Data 360
---
# Model Data in Data 360

**important:** This documentation is available as a developer preview. Documentation isn’t generally available unless or until Salesforce announces its general availability in documentation or in press releases or public statements. All commands, parameters, and other information is subject to change or deprecation at any time, with or without notice. Don't implement functionality in production with these commands or tools.

**note:** As of October 14, 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data 360 in our application and documentation. While the name is new, the functionality and content remains unchanged.

Learn about the key terms and concepts related to data ingestion and modeling in Data 360. Find reference material on standard data model objects (DMOs), including fields, descriptions, and relationships, along with mappings associated with data bundles.

- [**Standard DMOs**](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/std_dmos/c360dm-si-entity-interface-dmos-introduction.md)
- [**Standard DLO to DMO Mappings**](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/standard_mappings/c360dm-standard_mappings.md)
- [**Standard Data Bundles**](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/fbdk/file-based-data-kits-introduction.md)
- [**Data 360 Extensibility Readiness Matrix**](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360a-api-isv-readiness-data.md)
- [**SSOT DMOs**](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-datamodelobjects.md)
- [**Legacy Data Bundles**](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360a-starter-data-bundles.md)

## Customer 360 Data Model

The Customer 360 Data Model is the standard data model used by Data 360 to aid in data modeling and extensibility across platforms. It serves as the framework for unifying raw data into a single, actionable view.

## DLOs and DMOs

Data lake objects (DLOs) are the foundational storage containers where ingested or federated data is first held. They act as the raw building blocks of the data lake, capturing the initial state of information brought into the system. Data model objects (DMOs) are created by mapping DLOs into standardized groupings. These objects provide physical or virtual views of the underlying data, allowing for either standard or custom configurations.

## Data Bundles

A data bundle is a Salesforce-defined data stream definition that includes mapping to Data 360 DMOs. After a data stream is deployed, the data bundle automatically maps source objects from the source to a DMO in Data 360. You can add or customize the data mappings to meet your business needs.

## Related Content

![link icon](https://developer.salesforce.com/docs/media/landing_link.png '{"class": "image-icon-md"}') [_Salesforce Developer_: Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_list.htm)

![link icon](https://developer.salesforce.com/docs/media/landing_link.png '{"class": "image-icon-md"}') [_Salesforce Developers_: Data Model Diagrams for Salesforce Objects](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/data_model.htm)

![Help icon](https://developer.salesforce.com/docs/media/landing_knowledge_base.png '{"class": "image-icon-md"}') [_Salesforce Help_: Data Model Concepts](https://help.salesforce.com/s/articleView?id=data.c360_a_understanding_and_using_the_data_model.htm)

![link icon](https://developer.salesforce.com/docs/media/landing_link.png '{"class": "image-icon-md"}') [_Salesforce Developers_: Data Model Gallery for Data 360](https://developer.salesforce.com/docs/platform/data-models/guide/data-cloud-category.html)

![trailhead icon](https://developer.salesforce.com/docs/media/landing_trailhead_alt.png '{"class": "image-icon-md"}') [_Trailhead_: Customer 360 Data Model for Data 360](https://trailhead.salesforce.com/en/content/learn/modules/customer-360-data-model-for-customer-data-platform)

![Help icon](https://developer.salesforce.com/docs/media/landing_knowledge_base.png '{"class": "image-icon-md"}') [_Salesforce Help_: Customer 360 Data Model](https://help.salesforce.com/s/articleView?id=data.c360_a_c360datamodel.htm&type=5)

![Help icon](https://developer.salesforce.com/docs/media/landing_knowledge_base.png '{"class": "image-icon-md"}') [_Salesforce Help_: Data Mapping](https://help.salesforce.com/s/articleView?id=data.c360_a_data_mapping.htm&type=5)

![Help icon](https://developer.salesforce.com/docs/media/landing_knowledge_base.png '{"class": "image-icon-md"}') [_Salesforce Help_: Data Types and Date Formats](https://help.salesforce.com/s/articleView?language=en_US&type=5&id=sf.c360_a_data_types_and_date_formats.htm)