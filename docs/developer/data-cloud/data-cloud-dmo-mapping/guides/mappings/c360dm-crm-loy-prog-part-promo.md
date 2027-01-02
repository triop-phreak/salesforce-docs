---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78bbd2f096fc9bbc432b18f6db824f4aee7efa9c7692d81a0b6cbf667cac6597
title: "Salesforce CRM: Loyalty Program Partner Promotion Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-loy-prog-part-promo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-loy-prog-part-promo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eac8f3e961a649adf3c372a2be536bb12bd52ead74e9bf504034a9e4d78a55c8
products:
  - Data 360
---
# Salesforce CRM: Loyalty Program Partner Promotion Mapping

These data mappings are for the Loyalty Program Partner Promotion DLO found in the Loyalty Management bundle of the Salesforce CRM Connector for Data 360. Data refers to a promotion that a loyalty program runs in collaboration with a loyalty program partner.

## Data Bundle

- Loyalty Management

## DLO to DMO Mapping

These data mappings relate to the Loyalty Program Partner Promotion object included in the Salesforce CRM connector and how that data connects to DMOs. Learn more about the DLOs in the [Loyalty Management Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.248.0.loyalty.meta/loyalty/loyalty_api_overview.htm).

| DLO Field                            | DLO Field Data Type | DMO                               | DMO Field Name                       |
| ------------------------------------ | ------------------- | --------------------------------- | ------------------------------------ |
| Contribution Percentage              | percent             | Loyalty Program Partner Promotion | Contribution Percentage              |
| Loyalty Program Partner ID           | reference           | Loyalty Program Partner Promotion | Loyalty Program Partner              |
| Loyalty Program Partner Promotion ID | id                  | Loyalty Program Partner Promotion | Loyalty Program Partner Promotion Id |
| Name                                 | string              | Loyalty Program Partner Promotion | Name                                 |
| Promotion ID                         | reference           | Loyalty Program Partner Promotion | Promotion                            |
