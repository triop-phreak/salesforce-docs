---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 986f036a95e2aa2fcb80fd96c80fafce27e36152e3009813b3bce5ea1d775a01
title: "Salesforce CRM: Product Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-product.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-product.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5addedc5fa29204390e60d299cd06207ff93e7ab97d9704cc129419b7f032ca3
products:
  - Data 360
---
# Salesforce CRM: Product Mapping

These data mappings are for the Product DLO found in the Loyalty Management bundle of the Salesforce CRM Connector for Data 360. A product that the company sells.

## Data Bundle

- Loyalty Management

## DLO to DMO Mapping

These data mappings relate to the Product object included in the Salesforce CRM connector and how that data connects to DMOs. Learn more about the DLOs in the [Loyalty Management Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.248.0.loyalty.meta/loyalty/loyalty_api_overview.htm).

| DLO Field                | DLO Field Data Type | DMO     | DMO Field Name           |
| ------------------------ | ------------------- | ------- | ------------------------ |
| Product Code             | string              | Product | Product Code             |
| Description              | textarea            | Product | Description              |
| Product Family           | picklist            | Product | Product Family           |
| Product ID               | id                  | Product | Product Id               |
| Name                     | string              | Product | Product Name             |
| Product SKU              | string              | Product | Product SKU              |
| Quantity Unit Of Measure | picklist            | Product | Quantity Unit Of Measure |
