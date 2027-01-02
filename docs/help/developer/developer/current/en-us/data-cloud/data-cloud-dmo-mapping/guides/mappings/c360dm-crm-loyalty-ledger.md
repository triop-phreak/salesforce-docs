---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66ebf50b0545fe30a51d9f0bdb55a60841d7fa99b50083573b30ebcb29cb59bb
title: "Salesforce CRM: Loyalty Ledger Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-loyalty-ledger.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-loyalty-ledger.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bae77d5f358d401685f581b816ab41a3845da0610b926d1bd8ed5e58db25257e
products:
  - Data 360
---
# Salesforce CRM: Loyalty Ledger Mapping

These data mappings are for the Loyalty Ledger DLO found in the Loyalty Management bundle of the Salesforce CRM Connector for Data 360. A ledger contains information about credited, debited, or adjusted member activity points by transaction journals.

## Data Bundle

- Loyalty Management

## DLO to DMO Mapping

These data mappings relate to the Loyalty Ledge object included in the Salesforce CRM connector and how that data connects to DMOs. Learn more about the DLOs in the [Loyalty Management Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.248.0.loyalty.meta/loyalty/loyalty_api_overview.htm).

| DLO Field                 | DLO Field Data Type | DMO            | DMO Field Name                           |
| ------------------------- | ------------------- | -------------- | ---------------------------------------- |
| Activity Date             | dateTime            | Loyalty Ledger | Activity Date                            |
| Created Date              | dateTime            | Loyalty Ledger | Created Date                             |
| Correlation ID            | string              | Loyalty Ledger | Data Entity Instance                     |
| Event Type                | picklist            | Loyalty Ledger | Financial Transaction Type               |
| Last Modified Date        | dateTime            | Loyalty Ledger | Last Modified Date                       |
| Points                    | double              | Loyalty Ledger | Loyalty Currency Unit Quantity           |
| Loyalty Ledger ID         | id                  | Loyalty Ledger | Loyalty Ledger Id                        |
| Currency ID               | reference           | Loyalty Ledger | Loyalty Program Currency                 |
| Expiry Date               | date                | Loyalty Ledger | Loyalty Program Currency Expiration Date |
| Loyalty Program Member ID | reference           | Loyalty Ledger | Loyalty Program Member                   |
| Transaction Journal ID    | reference           | Loyalty Ledger | Loyalty Transaction Journal              |
