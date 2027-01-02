---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6daa3898f3fcb87328b5c732167db64323905b2cd75f0d2c46c7062f515504e
title: "Salesforce CRM: Voucher Definition Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-voucher-def.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-voucher-def.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ddcd697b6348f317319d44baf6599c76be7736ad908653cb9f2903fe28ee840
products:
  - Data 360
---
# Salesforce CRM: Voucher Definition Mapping

These data mappings are for the Voucher Definition DLO found in the Loyalty Management bundle of the Salesforce CRM Connector for Data 360. A voucher definition is a template that used to issue vouchers to members of a loyalty program.

## Data Bundle

- Loyalty Management

## DLO to DMO Mapping

These data mappings relate to the Voucher Definition object included in the Salesforce CRM connector and how that data connects to DMOs. Learn more about the DLOs in the [Loyalty Management Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.248.0.loyalty.meta/loyalty/loyalty_api_overview.htm).

| DLO Field              | DLO Field Data Type | DMO                | DMO Field Name          |
| ---------------------- | ------------------- | ------------------ | ----------------------- |
| Created Date           | dateTime            | Voucher Definition | Created Date            |
| Discount Percentage    | int                 | Voucher Definition | Discount Percent        |
| Effective Date         | date                | Voucher Definition | Effective Date          |
| Expiration Date        | date                | Voucher Definition | Expiration Date         |
| Expiration Period      | int                 | Voucher Definition | Expiration Period       |
| Face Value             | currency            | Voucher Definition | Face Value Amount       |
| Voucher Definition ID  | id                  | Voucher Definition | Voucher Definition Id   |
| Action                 | boolean             | Voucher Definition | Is Active               |
| Last Modified Date     | dateTime            | Voucher Definition | Last Modified Date      |
| Loyalty Program ID     | reference           | Voucher Definition | Loyalty Program         |
| Account ID             | reference           | Voucher Definition | Partner Account         |
| Expiration Type        | picklist            | Voucher Definition | Voucher Expiration Type |
| Expiration Period Unit | picklist            | Voucher Definition | Expiration Period UOM   |
| Type                   | picklist            | Voucher Definition | Voucher Type            |
