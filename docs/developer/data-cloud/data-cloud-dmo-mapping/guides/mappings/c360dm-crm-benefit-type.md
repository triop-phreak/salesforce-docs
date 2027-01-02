---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 632b376b075a40778b5f75db0a892aad1c8595dbbba76e8991883f6561be2a3f
title: "Salesforce CRM: Benefit Type Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-benefit-type.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-benefit-type.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41190e8f4fe6371a884eff4169c918f6b7e6ae6d9a4610a8f4e2409709974c37
products:
  - Data 360
---
# Salesforce CRM: Benefit Type Mapping

These data mappings are for the Benefit DLO found in the Loyalty Management bundle of the Salesforce CRM Connector for Data 360. A benefit type is used to categorize benefits that are offered to members of the loyalty program.

## Data Bundle

- Loyalty Management

## DLO to DMO Mapping

These data mappings relate to the Benefit Type object included in the Salesforce CRM connector and how that data connects to DMOs. Learn more about the DLOs in the [Loyalty Management Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.248.0.loyalty.meta/loyalty/loyalty_api_overview.htm).

| DLO Field          | DLO Field Data Type | DMO                  | DMO Field Name           |
| ------------------ | ------------------- | -------------------- | ------------------------ |
| Benefit Type ID    | id                  | Loyalty Benefit Type | Benefit Type Id          |
| Benefit Type Name  | string              | Loyalty Benefit Type | Name                     |
| Category           | picklist            | Loyalty Benefit Type | Loyalty Benefit Category |
| Created Date       | dateTime            | Loyalty Benefit Type | Created Date             |
| Last Modified Date | dateTime            | Loyalty Benefit Type | Last Modified Date       |
| Loyalty Program ID | reference           | Loyalty Benefit Type | Loyalty Program          |
