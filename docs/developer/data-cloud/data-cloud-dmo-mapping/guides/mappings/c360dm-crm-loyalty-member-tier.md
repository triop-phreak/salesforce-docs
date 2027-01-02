---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34cb2325e7fb1c5debe3a2f7d9516e21b7c3a1ee4de426a6da149756876fd01c
title: "Salesforce CRM: Loyalty Member Tier Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-loyalty-member-tier.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-loyalty-member-tier.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 199ff9ef2e8f935b43389492460410d6ab74b5b2e4a7bea74180ae9e100d00ee
products:
  - Data 360
---
# Salesforce CRM: Loyalty Member Tier Mapping

These data mappings are for the Loyalty Member Tier DLO found in the Loyalty Management bundle of the Salesforce CRM Connector for Data 360. A tier that is assigned to a member based on their engagement with the loyalty program.

## Data Bundle

- Loyalty Management

## DLO to DMO Mapping

These data mappings relate to the Loyalty Member Tier object included in the Salesforce CRM connector and how that data connects to DMOs. Learn more about the DLOs in the [Loyalty Management Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.248.0.loyalty.meta/loyalty/loyalty_api_overview.htm).

| DLO Field                 | DLO Field Data Type | DMO                 | DMO Field Name                  |
| ------------------------- | ------------------- | ------------------- | ------------------------------- |
| Change Reason Type        | picklist            | Loyalty Member Tier | Loyalty Member Tier Change Type |
| Created Date              | dateTime            | Loyalty Member Tier | Created Date                    |
| Effective Date            | date                | Loyalty Member Tier | Effective Date                  |
| Loyalty Member Tier ID    | id                  | Loyalty Member Tier | Loyalty Member Tier Id          |
| Last Modified Date        | dateTime            | Loyalty Member Tier | Last Modified Date              |
| Loyalty Program Member ID | reference           | Loyalty Member Tier | Loyalty Program Member          |
| Loyalty Tier ID           | reference           | Loyalty Member Tier | Loyalty Tier                    |
| Reason for Change         | string              | Loyalty Member Tier | Tier Change Reason              |
| Tier Expiration Date      | date                | Loyalty Member Tier | Tier Expiration Date            |
