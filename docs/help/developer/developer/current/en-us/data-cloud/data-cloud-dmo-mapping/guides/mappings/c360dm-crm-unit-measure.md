---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05b61440f8186130a85ed23f398f157b8f56877a2ff708e6ef468bf849ac4a37
title: "Salesforce CRM: Unit of Measure Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-unit-measure.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-unit-measure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf9db52b8196b582d6976884f90fea595bf0ee854e9dd8d09f50e9c8afcfa29f
products:
  - Data 360
---
# Salesforce CRM: Unit of Measure Mapping

These data mappings are for the Unit of Measure DLO found in the Loyalty Management bundle of the Salesforce CRM Connector for Data 360. The unit of measure for a product purchased by a loyalty program member.

## Data Bundle

- Loyalty Management

## DLO to DMO Mapping

These data mappings relate to the Unit of Measure object included in the Salesforce CRM connector and how that data connects to DMOs. Learn more about the DLOs in the [Loyalty Management Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.248.0.loyalty.meta/loyalty/loyalty_api_overview.htm).

| DLO Field          | DLO Field Data Type | DMO             | DMO Field Name       |
| ------------------ | ------------------- | --------------- | -------------------- |
| Name               | string              | Unit of Measure | Name                 |
| Unit Code          | string              | Unit of Measure | Unit Of Measure Code |
| Unit of Measure ID | id                  | Unit of Measure | Unit of Measure Id   |
| Type               | picklist            | Unit of Measure | Unit Of Measure Type |
