---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8cf7aed18415866327a48e90d6bfadc6a006764a6c2ad31e20451ddd4d88bd2
title: Prepare and Model Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_prepare_and_model_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_prepare_and_model_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd03f3374d4f6e731286dc89499a7a89d311f1760bbf445569b59a0d5e0b0fc4
description: Data being brought into Data 360 can be transformed and prepped before mapping. During data mapping, the preserved data source schema is mapped to an opinionated and extensible data model, called the Customer 360 Data Model. After the data is mapped, you can further query and manipulate your data to make it easier to work with for use across Salesforce.
products:
  - Data 360
release: "264"
---
# Prepare and Model Data

Data being brought into Data 360 can be transformed and prepped before mapping. During data mapping, the preserved data source schema is mapped to an opinionated and extensible data model, called the Customer 360 Data Model. After the data is mapped, you can further query and manipulate your data to make it easier to work with for use across Salesforce.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note

As of October 14, 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

The data model is powered by the Customer 360 Data Model, by way of a data lake object (DLO) to data model object (DMO) mapping and relationship experience. Information about an individual is stored in the Unified Individual DMO, enabling marketers to create a segmentation strategy and publish segments to activation targets.

To learn more, review the associated Trailhead content.

![Trailhead icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/landing_trailhead_alt.png)[Customer 360 Data Model for Data 360](https://trailhead.salesforce.com/content/learn/modules/customer-360-data-model-for-customer-data-platform)

![Trailhead icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/landing_trailhead_alt.png)[Batch Data Transforms in Data 360: Quick Look](https://trailhead.salesforce.com/content/learn/modules/batch-data-transforms-in-data-cloud-quick-look)

![Trailhead icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/landing_trailhead_alt.png)[Streaming Data Transforms in Data 360: Quick Look](https://trailhead.salesforce.com/content/learn/modules/streaming-data-transforms-quick-look)

![Graphic divider](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/Comms_DC_Divider_tan.png)

- **[Data Cleansing and Preparation](https://help.salesforce.com/s/articleView?id=data.c360_a_cleansing_data.htm&release=264.0.0&type=5)**  
    Cleaning and preparing your data is crucial for success when using the Data 360 segmentation and activation capabilities.
- **[Data Mapping](https://help.salesforce.com/s/articleView?id=data.c360_a_data_mapping.htm&release=264.0.0&type=5)**  
    Data ingested by all data streams is written to data lake objects (DLOs). After creating your data streams, you must associate your DLOs to data model objects (DMOs). Only mapped fields and objects with relationships can be used for Segmentation and Activation.
- **[Data Model Objects (DMOs)](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm&release=264.0.0&type=5)**  
    Create, view, and manage data model objects (DMOs). DMOs are fundamental to Data 360. Familiarize yourself with the definitions, concepts, and resources related to DMOs before creating or working with them.
- **[Simple Start in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_simple_start.htm&release=264.0.0&type=5)**  
    Streamline your initial Data 360 setup with Simple Start. Bypass manual bundle configuration and field mapping by syncing metadata and creating standardized data structures for your Salesforce CRM data in minutes. Because the system initially syncs only metadata, you consume credits only after activating related data streams and downstream processes.