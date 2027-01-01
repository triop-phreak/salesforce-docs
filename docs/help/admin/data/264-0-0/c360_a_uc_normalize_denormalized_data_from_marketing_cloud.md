---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e770e10857705ba87d104668c9cad7d4c6d25c9682b840e58e761cd6c14bc575
title: Normalize Denormalized Data Use Case
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_uc_normalize_denormalized_data_from_marketing_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_uc_normalize_denormalized_data_from_marketing_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5b668ddc17b944f43f7aee1efc724290700882005c7b31ea7833a59fb924dd2
description: In this use case, the data comes from a single Marketing Cloud Engagement data extension but must be normalized to map to the Data 360 data model objects (DMO).
products:
  - Data 360
release: "264"
---
# Normalize Denormalized Data Use Case

In this use case, the data comes from a single Marketing Cloud Engagement data extension but must be normalized to map to the Data 360 data model objects (DMO).

The source data has two email addresses and two phone numbers for a customer. However, in the Data 360 data model, you can map only one email address and one phone number to the individual DMO. To retain the customer’s additional contact details, you normalize the contact point data before ingesting it.

![Denormalized Marketing Cloud data showing multiple contact information for an individual](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/Example-denormalized-MCdata.png)

To normalize the data, divide the data into three tables that can map to the Individual DMO, Contact Point Email DMO, and Contact Point Phone DMO and define the relationship between them.

![Normalized individual data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/Example-normalized-individual-data.png)

When mapping data to a DMO, each record requires a primary key that uniquely identifies it across all the data sources.

To map attributes to the Contact Point Email and Contact Point Phone DMO, you need more than the Contact Id value, because you’re ingesting multiple email addresses and phone numbers for a single Contact Id. Therefore, you extend the data at ingestion through the use of formula fields and generate primary keys.

To map to the Contact Point Phone DMO, create a primary key CP\_Phone\_Id using a composite key by concatenating the Contact Id and Phone Number fields. This primary key is a representative example of how primary keys can be generated at ingestion time using formula fields.

![Normalized contact point phone data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/Example-normalized-cpphone-data.png)

Similarly, to map to the Contact Point Email DMO, create a primary key CP\_Email\_Id using a composite key by concatenating the Contact Id and Email Address fields.

![Normalized contact point email data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/Example-normalized-cpemail-data.png)