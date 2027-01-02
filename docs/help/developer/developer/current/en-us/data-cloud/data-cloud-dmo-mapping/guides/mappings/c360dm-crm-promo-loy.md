---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b73a19012553fac8e737088818a60d8d3a644d2b0d89d5f92abc02a12d2d64e
title: "Salesforce CRM: Promotion Loyalty Partner Product Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-promo-loy.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-promo-loy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4db774fa75ee19c8a4180fcddf59a3d8873d7492d9cd479afffd0efdbc646c72
products:
  - Data 360
---
# Salesforce CRM: Promotion Loyalty Partner Product Mapping

These data mappings are for the Promotion Loyalty Partner Product DLO found in the Loyalty Management bundle of the Salesforce CRM Connector for Data 360. A product that’s eligible for a promotion. Members are provided with the promotion’s reward when they purchase a product that’s eligible for the promotion.

## Data Bundle

- Loyalty Management

## DLO to DMO Mapping

These data mappings relate to the Promotion Loyalty Partner Product object included in the Salesforce CRM connector and how that data connects to DMOs. Learn more about the DLOs in the [Loyalty Management Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.248.0.loyalty.meta/loyalty/loyalty_api_overview.htm).

| DLO Field                            | DLO Field Data Type | DMO                               | DMO Field Name                       |
| ------------------------------------ | ------------------- | --------------------------------- | ------------------------------------ |
| Created Date                         | dateTime            | Promotion Loyalty Partner Product | Created Date                         |
| Promotion Loyalty Partner Product ID | id                  | Promotion Loyalty Partner Product | Promotion Loyalty Partner Product Id |
| Last Modified Date                   | dateTime            | Promotion Loyalty Partner Product | Last Modified Date                   |
| Loyalty Partner Product ID           | reference           | Promotion Loyalty Partner Product | Loyalty Partner Product              |
| Promotion ID                         | reference           | Promotion Loyalty Partner Product | Promotion                            |
