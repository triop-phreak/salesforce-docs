---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fc6379100cd0eddae7ba606d1f443d7bb18557dc6560431f77e43f8e40746a9
title: "Commerce: Product Attribute Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-commerce-process-att.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-commerce-process-att.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a99815c487e40ad8e76052246b5208c433d6d6d85713d656e6340825253d2776
products:
  - Data 360
---
# Commerce: Product Attribute Mapping

After a data stream is deployed, the Commerce data bundle automatically maps data from Commerce Cloud to data model objects (DMO)s in Data 360. Product Attribute data is information about product attributes, for example, the type of material used for ShoeXYZ.

## DLO to DMO Mapping

These data mappings relate to the ProductAttribute object included in the Salesforce Commerce connector and how that data connects to DMOs.

| DLO Field       | DLO Field Data Type | DMO              | DMO Field Name  |
| --------------- | ------------------- | ---------------- | --------------- |
| Id              | ID                  | ProductAttribute | id              |
| ProductId       | reference           | ProductAttribute | ProductId       |
| VariantParentId | reference           | ProductAttribute | VariantParentId |
| Name            | string              | ProductAttribute | Name            |
