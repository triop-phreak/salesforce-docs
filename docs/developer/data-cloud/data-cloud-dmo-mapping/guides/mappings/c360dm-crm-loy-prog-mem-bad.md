---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 862c23523d23080f2edc37c86a1d65a10a08a3d13313728919176b6da41313b9
title: "Salesforce CRM: Loyalty Program Member Badge Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-loy-prog-mem-bad.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-loy-prog-mem-bad.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fba5aa80e8ec70ac9112ac473389ab4e912917cfcbd9ac06a2f77daa5556c08d
products:
  - Data 360
---
# Salesforce CRM: Loyalty Program Member Badge Mapping

These data mappings are for the Loyalty Program Member Badge DLO found in the Loyalty Management bundle of the Salesforce CRM Connector for Data 360. This data includes information about a badge assigned to a member as a reward for engaging with the loyalty program.

## Data Bundle

- Loyalty Management

## DLO to DMO Mapping

These data mappings relate to the Loyalty Program Member Badge object included in the Salesforce CRM connector and how that data connects to DMOs. Learn more about the DLOs in the [Loyalty Management Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.248.0.loyalty.meta/loyalty/loyalty_api_overview.htm).

| DLO Field                       | DLO Field Data Type | DMO                          | DMO Field Name                  |
| ------------------------------- | ------------------- | ---------------------------- | ------------------------------- |
| End Date                        | date                | Loyalty Program Member Badge | End Date                        |
| Loyalty Program Badge ID        | reference           | Loyalty Program Member Badge | Loyalty Program Badge           |
| Loyalty Program Member ID       | reference           | Loyalty Program Member Badge | Loyalty Program Member          |
| Loyalty Program Member Badge ID | id                  | Loyalty Program Member Badge | Loyalty Program Member Badge Id |
| Reason                          | string              | Loyalty Program Member Badge | Reason                          |
| Start Date                      | date                | Loyalty Program Member Badge | Start Date                      |
| Status                          | picklist            | Loyalty Program Member Badge | Status                          |
