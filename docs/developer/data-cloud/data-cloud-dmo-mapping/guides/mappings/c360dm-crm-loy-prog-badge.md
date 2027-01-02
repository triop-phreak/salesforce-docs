---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cae542c000707d7354b2614d927829b18b77d098efc1b72672645134a6006d01
title: "Salesforce CRM: Loyalty Program Badge Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-loy-prog-badge.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-loy-prog-badge.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a989b0c519cf92cb7eb084580bf7aa21edc49225656cab664785e7c246b35226
products:
  - Data 360
---
# Salesforce CRM: Loyalty Program Badge Mapping

These data mappings are for the Loyalty Program Badge DLO found in the Loyalty Management bundle of the Salesforce CRM Connector for Data 360. Data refers to a badge assigned to a member as a reward for engaging with the loyalty program.

## Data Bundle

- Loyalty Management

## DLO to DMO Mapping

These data mappings relate to the Loyalty Program Badge object included in the Salesforce CRM connector and how that data connects to DMOs. Learn more about the DLOs in the [Loyalty Management Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.248.0.loyalty.meta/loyalty/loyalty_api_overview.htm).

| DLO Field                | DLO Field Data Type | DMO                   | DMO Field Name           |
| ------------------------ | ------------------- | --------------------- | ------------------------ |
| Status                   | picklist            | Loyalty Program Badge | Badge Status             |
| Validity Type            | picklist            | Loyalty Program Badge | Badge Validity Type      |
| Description              | string              | Loyalty Program Badge | Description              |
| Image                    | url                 | Loyalty Program Badge | Image URL                |
| Loyalty Program ID       | reference           | Loyalty Program Badge | Loyalty Program          |
| Loyalty Program Badge ID | id                  | Loyalty Program Badge | Loyalty Program Badge Id |
| Name                     | string              | Loyalty Program Badge | Name                     |
| Start Date               | date                | Loyalty Program Badge | Start Date               |
| Validity Duration        | int                 | Loyalty Program Badge | Validity Duration        |
| Validity Duration Unit   | picklist            | Loyalty Program Badge | Validity Duration UOM    |
| Validity End Date        | date                | Loyalty Program Badge | Validity End Date        |
