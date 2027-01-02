---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7dcf15dcbd3bbb068d4f400eec7da6107f0d8a91d81e12ca6c634780941189a
title: Object Model in Data 360
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dev/guides/dc-object-model.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dev/guide/dc-object-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef6079f1a63b0223522b9d2974a0d1a43c49b1b8f794c2de475b6f87030ac1a6
products:
  - Data 360
---
# Object Model in Data 360

The Customer 360 Data Model includes different types of data objects.

| Object Type                             | Description                                                                                                                                                                                                                                                                                         | More Information in Help                                                                                                                                                                                      |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Data Lake Object (DLO)                  | A container for the data ingested into Data 360.                                                                                                                                                                                                                                                    | [Data Ingestion and Modeling](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion_and_modeling.htm&type=5)                                                                                |
| Data Model Object (DMO)                 | A harmonized grouping of data created from data streams, insights, and other sources. You standardize the data in a DLO by mapping it to a DMO using the Customer 360 Model.                                                                                                                        | [Data Model Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm&type=5) [Data Mapping](https://help.salesforce.com/s/articleView?id=data.c360_a_data_mapping.htm&type=5) |
| Unified Data Model Object (Unified DMO) | A DMO that contains unified data after you unify disparate data by using identity resolution rulesets.                                                                                                                                                                                              | [Unify Source Profiles](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution.htm&type=5)                                                                                              |
| Calculated Insight Object (CIO)         | A calculated multidimensional metric from your entire digital state stored in Data 360. Your metrics can include customer lifetime value (LTV), Most Viewed Categories, and customer satisfaction score (CSAT) at the profile, segment, population level, or any other desired specialized metrics. | [Enhance Data with Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_insights.htm&type=5)                                                                                                    |

**See Also**

- _Trailhead_: [Customer 360 Data Model for Data Cloud](https://trailhead.salesforce.com/content/learn/modules/customer-360-data-model-for-customer-data-platform)
- _Data Cloud Reference Guide_: [Model Data in Data Cloud](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_model_data.htm)
