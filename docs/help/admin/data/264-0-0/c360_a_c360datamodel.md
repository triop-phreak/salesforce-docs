---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0ccc1931a9ea314e49562d96a6c084c03fa28302992c222e7b54ad4b4dbd65d
title: Customer 360 Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_c360datamodel.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_c360datamodel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ebf74ad3e45375a3ed9abe3877c35720e695a058e7b76db1e270710af4f15b77
description: The Customer 360 Data Model reduces the complexities of integrating data across cloud applications by providing standardized data guidelines. Extend the data model to create data lakes, generate analytics, train machine-learning models, build a single view of the customer, and more.
products:
  - Data 360
release: "264"
---
# Customer 360 Data Model

The Customer 360 Data Model reduces the complexities of integrating data across cloud applications by providing standardized data guidelines. Extend the data model to create data lakes, generate analytics, train machine-learning models, build a single view of the customer, and more.

The Customer 360 Data Model is organized into subject areas. Each area represents a major business activity, such as customer information, product, or engagement data. A subject area consists of data model objects (DMO).

![subject area diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/TH_SubjectAreaDataModel_052422_zh.png)

A DMO is a view of your data imported into Data 360 from data streams, insights, and other sources. A DMO uses attributes, or fields, to organize the data in specific and meaningful ways. The term “DMO” can refer to the Salesforce created and managed schema for a DMO or an instance of a DMO in an org based on the schema.

Multiple types of DMOs can be created and used in an org. A standard DMO is created based on the pattern of a schema DMO and inherits the name, shape, and semantics of the referent. You can also create and define custom DMOs directly in an org. Additional subtypes of custom DMOs are created and used for specific features in Data 360.

Data imported into Data 360 must be mapped to a DMO before it can be used for segmentation, activation, analytics, or any other operation. To get started with data mapping, add a connected data source to Data 360. After you connect a source, Data 360 accesses the source so that you can create mapping sets between objects and fields within it and the Customer 360 Data Model.

For more information about DMOs and other object types used in Data 360, see [Data Objects in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_lake_objects.htm&release=264.0.0&type=5 "When working with Data 360, it’s helpful to know about Data 360 data objects including data lake objects (DLO) and data model objects (DMO).").

The Customer 360 Data Model connects disparate data together by linking DMOs together through relationships. Here’s the full data relationship diagram for the Customer 360 Data Model.

![overview data model object](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/DataCloud_Overview_ERD_112524_zh.png)

For more details and a larger image, visit the [Data Model Gallery](https://developer.salesforce.com/docs/platform/data-models/guide/data-cloud-overview.html).

To learn more about this topic, review the [Customer 360 Data Model for Data 360](https://trailhead.salesforce.com/content/learn/modules/customer-360-data-model-for-customer-data-platform) Trailhead module.

- **[Case Data Model](https://help.salesforce.com/s/articleView?id=data.c360_a_case_data_model.htm&release=264.0.0&type=5)**  
    The Customer 360 Data Model case subject area groups and defines recorded issues, such as laptop connectivity problems or support tickets.
- **[Engagement Data Model](https://help.salesforce.com/s/articleView?id=data.c360_a_engagement_data_model.htm&release=264.0.0&type=5)**  
    The Customer 360 Data Model engagement subject defines interactions with a party. Example interactions are speaking to a customer over the phone or receiving a customer email.
- **[Loyalty Data Model](https://help.salesforce.com/s/articleView?id=data.c360_a_loyalty_data_model.htm&release=264.0.0&type=5)**  
    The Customer 360 Data Model loyalty subject area tracks and manages reward and recognition programs.
- **[Party Data Model](https://help.salesforce.com/s/articleView?id=data.c360_a_party_data_model.htm&release=264.0.0&type=5)**  
    The Customer 360 Data Model party subject groups data model objects (DMOs) that reflects contact information (personal or business) for a specific customer or account.
- **[Privacy Data Model](https://help.salesforce.com/s/articleView?id=data.c360_a_privacy_data_model.htm&release=264.0.0&type=5)**  
    The Customer 360 Data Model privacy subject tracks and stores certain data privacy preferences. Keep in mind that deciding how to honor customer privacy preferences is up to you.
- **[Product Subject Area](https://help.salesforce.com/s/articleView?id=data.c360_a_product_data_model.htm&release=264.0.0&type=5)**  
    The Customer 360 Data Model product subject area defines anything you plan to sell or any part of a product to track for service purposes.
- **[Sales Order Data Object](https://help.salesforce.com/s/articleView?id=data.c360_a_sales_order_data_model.htm&release=264.0.0&type=5)**  
    The Customer 360 Data Model sales order subject defines the future revenue or quantity for an opportunity by product family and rolls it up by territory, management (role), or hierarchy.
- **[Additional Standard Data Model Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_software_application_data_model.htm&release=264.0.0&type=5)**  
    The Customer 360 Data Model includes other standard data model objects that can help organize data in Data 360.
- **[Customer 360 Data Model: Individual and Contact Points](https://help.salesforce.com/s/articleView?id=data.c360_a_cloud_information_model_individual_and_contact_points.htm&release=264.0.0&type=5)**  
    When using the Customer 360 Data Model, Data 360 prepares a list of Salesforce-published objects, fields, metadata, and relationships to ensure consistency across applications and business processes. Individual and contact point objects are important concepts for successful and complete data streams.