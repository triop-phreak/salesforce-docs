---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1dd92b37f4bb5d63fd4d66a1bfbf0df9521e056a1f8751bce8560ab2989f2c48
title: "Salesforce CRM: Journal Type Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-journal-type.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-journal-type.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fdd951d8e7eba52de4a92e4524e3e44521de76ee1cc5914bd9da11eb8b2414ec
products:
  - Data 360
---
# Salesforce CRM: Journal Type Mapping

These data mappings are for the Journal type DLO found in the Loyalty Management bundle of the Salesforce CRM Connector for Data 360. A journal type is used to categorize transaction journals based on the types of members activities for which members can be rewarded.

## Data Bundle

- Loyalty Management

## DLO to DMO Mapping

These data mappings relate to the Journal type object included in the Salesforce CRM connector and how that data connects to DMOs. Learn more about the DLOs in the [Loyalty Management Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.248.0.loyalty.meta/loyalty/loyalty_api_overview.htm).

| DLO Field          | DLO Field Data Type | DMO                  | DMO Field Name             |
| ------------------ | ------------------- | -------------------- | -------------------------- |
| Created Date       | dateTime            | Loyalty Journal Type | Created Date               |
| Journal Type ID    | id                  | Loyalty Journal Type | Loyalty Journal Subtype Id |
| Last Modified Date | dateTime            | Loyalty Journal Type | Last Modified Date         |
| Name               | string              | Loyalty Journal Type | Name                       |
