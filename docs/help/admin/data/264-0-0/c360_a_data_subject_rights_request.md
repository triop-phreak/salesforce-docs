---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8814e1d125601904a22e58e1aa424aec04381824d1d7860f274578d103e6f807
title: Data Subject Rights Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_subject_rights_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_subject_rights_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f06e4ed7d60d96cd37150f5b01e2da50abe53781d38c8f659c7175649531c556
description: Learn more about how to submit Data Subject Rights requests in Data 360.
products:
  - Data 360
release: "264"
---
# Data Subject Rights Request

Learn more about how to submit Data Subject Rights requests in Data 360.

Submit Data Subject Rights requests using Individual ID as the identifying parameter. Requests must be submitted and processed separately in all connected Salesforce clouds, including Commerce Cloud.

![NTO example Unified Individual](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/DSRrequest_consent.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example Northern Trail Outfitters (NTO) has a Unified Individual profile for Samantha Smith that consists of two Source Individual profiles. These Source Individual profiles are identified as Individual ID 1234 and 5678. Samantha requests that Northern Trail Outfitters delete her personal data. When processing Samantha’s request, NTO submits a data deletion request to the Consent API using Individual ID 1234 and 5678 in the relevant API parameters.

- **[Obtain an Individual ID](https://help.salesforce.com/s/articleView?id=data.c360_a_consent_obtaining_individual_id.htm&release=264.0.0&type=5)**  
    Learn how to obtain an Individual ID in Data 360.

#### See Also

- [_Salesforce Help_: Customer 360 Data Model: Individual and Contact Points](https://help.salesforce.com/s/articleView?id=data.c360_a_cloud_information_model_individual_and_contact_points.htm&release=264.0.0&type=5 "When using the Customer 360 Data Model, Data 360 prepares a list of Salesforce-published objects, fields, metadata, and relationships to ensure consistency across applications and business processes. Individual and contact point objects are important concepts for successful and complete data streams.")
- [_Salesforce Help_: Unify Source Profiles](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_unify_source_profiles.htm&release=264.0.0&type=5 "Use identity resolution in Data 360 to consolidate data from different sources into comprehensive views of your customers and accounts. Identity resolution uses matching and reconciliation rules to link data about people or accounts into unified profiles. Identity resolution creates complete, actionable views of your customers but doesn’t create golden records and isn’t a master data management (MDM) system. Each unified profile contains all the unique contact point values from all sources. You choose which view of your customers to use based on each business use case you want to solve.")