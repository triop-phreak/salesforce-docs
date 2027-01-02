---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81d8f04d7c61c158d0db875918b48a2b4c6eb6f4fe026e765660138f954a49dd
title: "Salesforce CRM: Loyalty Program Group Member Relationship Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-loy-prog-group.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-loy-prog-group.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 540d83dbf50dd5f10c3402878b769bc96d2d0a05e69758ead144e5ee69d35684
products:
  - Data 360
---
# Salesforce CRM: Loyalty Program Group Member Relationship Mapping

These data mappings are for the Loyalty Program Group Member Relationship DLO found in the Loyalty Management bundle of the Salesforce CRM Connector for Data 360. This data includes the association between a loyalty program member and their groups, along with details of a member’s points contribution towards the associated group.

## Data Bundle

- Loyalty Management

## DLO to DMO Mapping

These data mappings relate to the Loyalty Program Group Member Relationship object included in the Salesforce CRM connector and how that data connects to DMOs. Learn more about the DLOs in the [Loyalty Management Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.248.0.loyalty.meta/loyalty/loyalty_api_overview.htm).

| DLO Field                               | DLO Field Data Type | DMO                                       | DMO Field Name                               |
| --------------------------------------- | ------------------- | ----------------------------------------- | -------------------------------------------- |
| Account ID                              | reference           | Loyalty Program Group Member Relationship | Account                                      |
| Contact ID                              | reference           | Loyalty Program Group Member Relationship | Account Contact                              |
| Member can redeem group points          | boolean             | Loyalty Program Group Member Relationship | Can Member Redeem From Group                 |
| Contribution Calculation Type           | picklist            | Loyalty Program Group Member Relationship | Contribution Calculation Type                |
| Loyalty Program Group Account Member ID | id                  | Loyalty Program Group Member Relationship | Loyalty Program Group Member Relationship Id |
| Loyalty Program Member ID               | reference           | Loyalty Program Group Member Relationship | Loyalty Program Group Member                 |
| Member Name                             | string              | Loyalty Program Group Member Relationship | Member Name                                  |
| Contribution Percentage                 | percent             | Loyalty Program Group Member Relationship | Member Point Contribution Percent            |
| Member Role                             | picklist            | Loyalty Program Group Member Relationship | Member Role                                  |
| Name                                    | string              | Loyalty Program Group Member Relationship | Name                                         |
| Loyalty Program Member ID               | reference           | Loyalty Program Group Member Relationship | Related Loyalty Program Member               |
