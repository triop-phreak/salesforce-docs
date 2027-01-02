---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1339a5db009f41bff1736a00efe328458a33251757174cb6785cbf7dac69a5f4
title: "Salesforce CRM: Loyalty Tier Benefit Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-loy-tier-ben.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-loy-tier-ben.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bfcf4a65f12451b8cb8f34453992b63fdeeb7b84d53a6cd59b87e2da181d8c20
products:
  - Data 360
---
# Salesforce CRM: Loyalty Tier Benefit Mapping

These data mappings are for the Loyalty Tier Benefit DLO found in the Loyalty Management bundle of the Salesforce CRM Connector for Data 360. A benefit that’s associated with a member’s tier in the loyalty program.

## Data Bundle

- Loyalty Management

## DLO to DMO Mapping

These data mappings relate to the Loyalty Tier Benefit object included in the Salesforce CRM connector and how that data connects to DMOs. Learn more about the DLOs in the [Loyalty Management Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.248.0.loyalty.meta/loyalty/loyalty_api_overview.htm).

| DLO Field               | DLO Field Data Type | DMO                  | DMO Field Name          |
| ----------------------- | ------------------- | -------------------- | ----------------------- |
| Created Date            | dateTime            | Loyalty Tier Benefit | Created Date            |
| Loyalty Tier Benefit ID | id                  | Loyalty Tier Benefit | Loyalty Tier Benefit Id |
| Last Modified Date      | dateTime            | Loyalty Tier Benefit | Last Modified Date      |
| Benefit ID              | reference           | Loyalty Tier Benefit | Loyalty Benefit         |
| Loyalty Tier ID         | reference           | Loyalty Tier Benefit | Loyalty Tier            |
