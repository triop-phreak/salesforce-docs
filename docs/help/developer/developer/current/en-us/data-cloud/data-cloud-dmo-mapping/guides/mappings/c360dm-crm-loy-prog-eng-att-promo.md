---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b606faf95c021cf40653f60d62fc6fb751544171d9cc5a117b4fd422ac81bf30
title: "Salesforce CRM: Loyalty Program Engagement Attribute Promotion Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-loy-prog-eng-att-promo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-loy-prog-eng-att-promo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6bf61a2744e1bb2299fbe07651b24182283bda510ab7e58fe1229151a4c089ce
products:
  - Data 360
---
# Salesforce CRM: Loyalty Program Engagement Attribute Promotion Mapping

These data mappings are for the Loyalty Program Engagement Attribute Promotion DLO found in the Loyalty Management bundle of the Salesforce CRM Connector for Data 360. Data refers to an association between a promotion and an engagement attribute. Use engagement attributes to track the progress of loyalty program members towards achieving promotion targets.

## Data Bundle

- Loyalty Management

## DLO to DMO Mapping

These data mappings relate to the Loyalty Program Engagement Attribute Promotion object included in the Salesforce CRM connector and how that data connects to DMOs. Learn more about the DLOs in the [Loyalty Management Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.248.0.loyalty.meta/loyalty/loyalty_api_overview.htm).

| DLO Field                                         | DLO Field Data Type | DMO                                            | DMO Field Name                           |
| ------------------------------------------------- | ------------------- | ---------------------------------------------- | ---------------------------------------- |
| Loyalty Program Engagement Attribute Promotion ID | id                  | Loyalty Program Engagement Attribute Promotion | Loyalty Pgm Engmt Attribute Promotion Id |
| Loyalty Program Engagement Attribute ID           | reference           | Loyalty Program Engagement Attribute Promotion | Loyalty Program Engagement Attribute     |
| Name                                              | string              | Loyalty Program Engagement Attribute Promotion | Name                                     |
| Promotion ID                                      | reference           | Loyalty Program Engagement Attribute Promotion | Promotion                                |
