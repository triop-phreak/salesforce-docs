---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ffa422ec7ff9a365e68e8f268e484d86e4b3781f6e42318b62751c48822327e
title: "Salesforce CRM: Promotion Market Segment Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-promo-mark-seg.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-promo-mark-seg.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4325b0bdfe39793c09af316b777bb9c5a9d45ae0a195fd3a7e7c0a4179ac6ae
products:
  - Data 360
---
# Salesforce CRM: Promotion Market Segment Mapping

These data mappings are for the Promotion Market Segment DLO found in the Loyalty Management bundle of the Salesforce CRM Connector for Data 360. Promotions are associated with market segments that the promotions are targeted towards.

## Data Bundle

- Loyalty Management

## DLO to DMO Mapping

These data mappings relate to the Promotion Market Segment object included in the Salesforce CRM connector and how that data connects to DMOs. Learn more about the DLOs in the [Loyalty Management Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.248.0.loyalty.meta/loyalty/loyalty_api_overview.htm).

| DLO Field                   | DLO Field Data Type | DMO                      | DMO Field Name              |
| --------------------------- | ------------------- | ------------------------ | --------------------------- |
| Market Segment ID           | reference           | Promotion Market Segment | Market Segment              |
| Promotion ID                | reference           | Promotion Market Segment | Promotion                   |
| Promotion Market Segment ID | id                  | Promotion Market Segment | Promotion Market Segment Id |
