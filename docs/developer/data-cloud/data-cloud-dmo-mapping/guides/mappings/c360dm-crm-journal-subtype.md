---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0ca667b98769717c8b550e4d9e438753d3d9e8768f43780bd0dc8de4cee4947
title: "Salesforce CRM: Journal Subtype Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-journal-subtype.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-journal-subtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80dd408fdeccad4f28d6945ddad7d2e1f2be55e808c915fa60955f043451ee71
products:
  - Data 360
---
# Salesforce CRM: Journal Subtype Mapping

These data mappings are for the Journal Subtype DLO found in the Loyalty Management bundle of the Salesforce CRM Connector for Data 360. Journal subtypes help categorize the types of member activities for which transaction journals are created.

## Data Bundle

- Loyalty Management

## DLO to DMO Mapping

These data mappings relate to the Journal Subtype object included in the Salesforce CRM connector and how that data connects to DMOs. Learn more about the DLOs in the [Loyalty Management Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.248.0.loyalty.meta/loyalty/loyalty_api_overview.htm).

| DLO Field          | DLO Field Data Type | DMO                     | DMO Field Name             |
| ------------------ | ------------------- | ----------------------- | -------------------------- |
| Created Date       | dateTime            | Loyalty Journal Subtype | Created Date               |
| Journal Type ID    | id                  | Loyalty Journal Subtype | Loyalty Journal Subtype Id |
| Last Modified Date | dateTime            | Loyalty Journal Subtype | Last Modified Date         |
| Name               | string              | Loyalty Journal Subtype | Name                       |
