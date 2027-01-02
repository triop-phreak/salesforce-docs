---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ef405e63c5df7e3185116c14e4c5d2569495a3799834fcf54fb598bdb3c8a2a
title: "Salesforce CRM: Loyalty Program Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-loy-prog.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-loy-prog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d48c106d5b419da717e860e452d857c1e7b746733366503cf50a4e9ac9827d4
products:
  - Data 360
---
# Salesforce CRM: Loyalty Program Mapping

These data mappings are for the Loyalty Program DLO found in the Loyalty Management bundle of the Salesforce CRM Connector for Data 360. This object includes data about a company’s loyalty program.

## Data Bundle

- Loyalty Management

## DLO to DMO Mapping

These data mappings relate to the Loyalty Program object included in the Salesforce CRM connector and how that data connects to DMOs. Learn more about the DLOs in the [Loyalty Management Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.248.0.loyalty.meta/loyalty/loyalty_api_overview.htm).

| DLO Field          | DLO Field Data Type | DMO             | DMO Field Name            |
| ------------------ | ------------------- | --------------- | ------------------------- |
| Created Date       | dateTime            | Loyalty Program | Created Date              |
| Loyalty Program ID | id                  | Loyalty Program | Loyalty Program Member Id |
| Last Modified Date | datetime            | Loyalty Program | Last Modified Date        |
| Program Name       | string              | Loyalty Program | Name                      |
| Status             | picklist            | Loyalty Program | Loyalty Program Status    |
