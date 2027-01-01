---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee55c03f8e4d679464d1decfde0549f838eba66e8e9fceea8cacd71f9ccf9f13
title: Import Data for Provider Cards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_provider_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_provider_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c1e7f2cb9870d5f903cfb753e4cd75cd3ff467254b27ba8089687fcdf69c8ff
description: The data that helps users identify practitioners is stored in the provider objects. To create these records quickly, you can use Composite API requests to create and link multiple records using a single API call.
products:
  - Health
release: "264"
---
# Import Data for Provider Cards

The data that helps users identify practitioners is stored in the provider objects. To create these records quickly, you can use Composite API requests to create and link multiple records using a single API call.

For example, data for healthcare provider Dr. Scott Kaplan is spread across these records: Account, Contact, Healthcare Provider, Person Education, Healthcare Provider NPI, Healthcare Practitioner Facility, Healthcare Provider Specialty, Healthcare Facility Network, and Healthcare Provider Taxonomy. That’s a lot of records. The Composite resource in REST API lets you create these records in a single API call. In fact, you can create 200 records per call.

For an example of how to use the Composite resource, see [Use Composite API Requests to Import Data for Provider Relationship Cards](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_provider_search_import_card_data.htm) in the _Health Cloud Developer Guide_.

#### See Also

- [Salesforce Help: Data Loader](https://help.salesforce.com/articleView?id=data_loader.htm&language=en_US)
- [Health Cloud Developer Guide: Provider Network Management Data Model](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_pnm_data_model.htm)
- [Health Cloud Developer Guide: Care Provider Searchable Field Object Object](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/sforce_api_objects_careprovidersearchablefield.htm)