---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb90120202bb47dc2932d7274618ad2f4402f68849791151a16a224874e3750a
title: "Salesforce CRM: Voucher Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-voucher.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-voucher.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 446fd2c3c99d636273deef2dec0861cc100486913a6814b19f65132a42896df7
products:
  - Data 360
---
# Salesforce CRM: Voucher Mapping

These data mappings are for the Voucher DLO found in the Loyalty Management bundle of the Salesforce CRM Connector for Data 360. Data is about a voucher issued to a loyalty program member.

## Data Bundle

- Loyalty Management

## DLO to DMO Mapping

These data mappings relate to the Voucher object included in the Salesforce CRM connector and how that data connects to DMOs. Learn more about the DLOs in the [Loyalty Management Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.248.0.loyalty.meta/loyalty/loyalty_api_overview.htm).

| DLO Field                 | DLO Field Data Type | DMO     | DMO Field Name              |
| ------------------------- | ------------------- | ------- | --------------------------- |
| Benefit ID                | reference           | Voucher | Loyalty Benefit             |
| Created Date              | dateTime            | Voucher | Created Date                |
| Discount Percentage       | int                 | Voucher | Discount Percent            |
| Effective Date            | date                | Voucher | Effective Date              |
| Expiration Date           | date                | Voucher | Expiration Date             |
| Face Value                | currency            | Voucher | Face Value Amount           |
| Voucher ID                | id                  | Voucher | Voucher Id                  |
| Last Modified Date        | dateTime            | Voucher | Last Modified Date          |
| Loyalty Program Member ID | reference           | Voucher | Loyalty Program Member      |
| Voucher Number            | string              | Voucher | Name                        |
| Promotion ID              | reference           | Voucher | Promotion                   |
| Reason                    | string              | Voucher | Notes                       |
| Status                    | picklist            | Voucher | Voucher Status              |
| Transaction Journal ID    | reference           | Voucher | Loyalty Transaction Journal |
| Use Date                  | date                | Voucher | Used Date                   |
| Voucher Definition ID     | reference           | Voucher | Voucher Definition          |
