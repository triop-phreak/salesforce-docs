---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4cfc0b1b01ac91df8d31b94c1dfcc0022f9bc0a1f6d7ff9544136e50b03f0f89
title: "Salesforce CRM: Category Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-category.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-category.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 203e130abfa93d9b6c4e9c2045208055a44cb68e1aaada5f99913cf54b1faef4
products:
  - Data 360
---
# Salesforce CRM: Category Mapping

These data mappings are for the Category DLO found in the Loyalty Management bundle of the Salesforce CRM Connector for Data 360. A category of products that the company sells.

## Data Bundle

- Loyalty Management

## DLO to DMO Mapping

These data mappings relate to the Category object included in the Salesforce CRM connector and how that data connects to DMOs. Learn more about the DLOs in the [Loyalty Management Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.248.0.loyalty.meta/loyalty/loyalty_api_overview.htm).

| DLO Field          | DLO Field Data Type | DMO              | DMO Field Name      |
| ------------------ | ------------------- | ---------------- | ------------------- |
| Catalog ID         | reference           | Product Category | Product Catalog     |
| Category ID        | reference           | Product Category | Parent Category     |
|                    | id                  | Product Category | Product Category Id |
| Created Date       | dateTime            | Product Category | Created Date        |
| Description        | textarea            | Product Category | Description         |
| Last Modified Date | dateTime            | Product Category | Last Modified Date  |
| Name               | string              | Product Category | Category Name       |
