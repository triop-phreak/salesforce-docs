---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fd3da758ecb2b0e76b0cb807204d81fb9a0c4cce2e6d985bbef75e23df67cc3
title: "Salesforce CRM: Loyalty Aggregated Point Expiration Ledger Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-loyalty-agg.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-loyalty-agg.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 70114857ffda9f361beb2a0701e1bf499feb213b0fea00c9f23ba5712c0fd8ea
products:
  - Data 360
---
# Salesforce CRM: Loyalty Aggregated Point Expiration Ledger Mapping

These data mappings are for the Loyalty Aggregated Point Expiration Ledger DLO found in the Loyalty Management bundle of the Salesforce CRM Connector for Data 360. A ledger that contains the details of a member’s fixed-type non-qualifying points that are set to expire on a particular date.

## Data Bundle

- Loyalty Management

## DLO to DMO Mapping

These data mappings relate to the Loyalty Aggregated Point Expiration Ledger object included in the Salesforce CRM connector and how that data connects to DMOs. Learn more about the DLOs in the [Loyalty Management Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.248.0.loyalty.meta/loyalty/loyalty_api_overview.htm).

| DLO Field                                     | DLO Field Data Type | DMO                                        | DMO Field Name                                |
| --------------------------------------------- | ------------------- | ------------------------------------------ | --------------------------------------------- |
| Expiration Date                               | date                | Loyalty Aggregated Point Expiration Ledger | Expiration Date                               |
| Expiration Points                             | double              | Loyalty Aggregated Point Expiration Ledger | Expiration Points Number                      |
| Loyalty Aggregated Point Expiration Ledger ID | id                  | Loyalty Aggregated Point Expiration Ledger | Loyalty Aggregated Point Expiration Ledger Id |
| Currency ID                                   | reference           | Loyalty Aggregated Point Expiration Ledger | Loyalty Program Currency                      |
| Loyalty Program Member ID                     | reference           | Loyalty Aggregated Point Expiration Ledger | Loyalty Program Member                        |
| Points Status                                 | picklist            | Loyalty Aggregated Point Expiration Ledger | Points Status                                 |
| Redeemed Points                               | double              | Loyalty Aggregated Point Expiration Ledger | Redeemed Points Number                        |
