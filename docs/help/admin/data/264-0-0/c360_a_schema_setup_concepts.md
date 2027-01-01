---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca01b306e6fd1d74a33435802d0c681b935f2476033dbfa17bd568798e99164e
title: Data Object Concepts and Schema in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_schema_setup_concepts.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_schema_setup_concepts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c9921a67f56d57fb2266c1628c7a6e6c3692d47a3d5f6ff5bbf14a35b4a3fbc
description: During ingestion, Data 360 retrieves a sample of your data and recommends a source schema. You can then review and modify the recommended schema.
products:
  - Data 360
release: "264"
---
# Data Object Concepts and Schema in Data 360

During ingestion, Data 360 retrieves a sample of your data and recommends a source schema. You can then review and modify the recommended schema.

In the schema, the non-editable header label identifies the source of the raw data. You can change the other labels.

- Field Label—A proposed Data 360 display name for each source header column.
- Field API Name—A proposed Data 360 API name for each source header column.
- Data Type—A suggested data type for each source header column. For information on supported data types, see [Data Types in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_types.htm&release=264.0.0&type=5 "Data 360 supports these data types.").
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_warning.png)
    
    Warning If you select the wrong data type, you must delete the data stream and re-create it. You can’t change a data type after the data stream is created.

- **[Source, Object Name, and Object API Name](https://help.salesforce.com/s/articleView?id=data.c360_a_source_object_name_and_object_api_name.htm&release=264.0.0&type=5)**  
    When ingesting a data set into Data 360, name the data set source.
- **[Category](https://help.salesforce.com/s/articleView?id=data.c360_a_category.htm&release=264.0.0&type=5)**  
    When creating a data stream, select a category or type of data found in that data stream.
- **[Primary Key](https://help.salesforce.com/s/articleView?id=data.c360_a_primary_key.htm&release=264.0.0&type=5)**  
    To create a data stream in Data Cloud, select a primary key or unique identifier for that source. If a data source doesn't have a field that can be used as a primary key, create a composite key by combining two or more source fields using a formula field.
- **[Categorize Anonymous and Known Profiles](https://help.salesforce.com/s/articleView?id=data.c360_a_ingestion_anonymous_vs_known_profiles.htm&release=264.0.0&type=5)**  
    During ingestion, a source profile is categorized as either anonymous or known based on the value in the Is Anonymous field on the Individual DMO in data streams. A source profile without that field mapped is always considered known. Add the mapping to differentiate between known and anonymous profiles.
- **[Organization Unit Identifier](https://help.salesforce.com/s/articleView?id=data.c360_a_organization_unit_identifier.htm&release=264.0.0&type=5)**  
    The Organization Unit Identifier is an optional field that allows you to specify business units in your Data 360 data.
- **[Data Lineage Fields](https://help.salesforce.com/s/articleView?id=data.c360_a_data_lineage_fields.htm&release=264.0.0&type=5)**  
    Data 360 adds fields to a data object to capture data source details.
- **[Source Object Schema Modifications](https://help.salesforce.com/s/articleView?id=data.c360_a_edit_source_object_schema.htm&release=264.0.0&type=5)**  
    You can modify Data 360 source object schema on the Data Stream details page. All changes are applied to future data imports. To apply logic retroactively, pull from the source and ingest into Data 360.
- **[Fully Qualified Keys](https://help.salesforce.com/s/articleView?id=data.c360_a_fully_qualified_keys.htm&release=264.0.0&type=5)**  
    Use Fully Qualified Keys (FQK) to avoid key conflicts when data from different sources are harmonized in the Data 360 data model.
- **[Create a Formula Field](https://help.salesforce.com/s/articleView?id=data.c360_a_formula_expression_library.htm&release=264.0.0&type=5)**  
    When you create a Data 360 data stream, you can choose to generate more fields. These supplemental fields can be hard-coded or derived from other fields in the data stream.
- **[Formula Expression Use Cases](https://help.salesforce.com/s/articleView?id=data.c360_a_formula_expression_use_cases.htm&release=264.0.0&type=5)**  
    These examples show use cases of formula expression functionality in Data 360.