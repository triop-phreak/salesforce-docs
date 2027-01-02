---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0804f47c4cbf1b27c3ccf841dce3f50947afefa16717117650a5f87d3a0e5c7
title: "Salesforce CRM: Loyalty Program Member Attribute Value Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-loy-prog-mem-att.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-loy-prog-mem-att.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b85631be08dbe485a57839cfe470bc5b0dc5fc1a6cecd2f5c22859b085124cc5
products:
  - Data 360
---
# Salesforce CRM: Loyalty Program Member Attribute Value Mapping

These data mappings are for the Loyalty Program Member Attribute Value DLO found in the Loyalty Management bundle of the Salesforce CRM Connector for Data 360. This data refers to the value achieved by a loyalty program member for an engagement attribute. A member’s progress towards the target for an engagement attribute is tracked across periods or for individual periods.

## Data Bundle

- Loyalty Management

## DLO to DMO Mapping

These data mappings relate to the Loyalty Program Member Attribute Value object included in the Salesforce CRM connector and how that data connects to DMOs. Learn more about the DLOs in the [Loyalty Management Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.248.0.loyalty.meta/loyalty/loyalty_api_overview.htm).

| DLO Field                                 | DLO Field Data Type | DMO                                    | DMO Field Name                        |
| ----------------------------------------- | ------------------- | -------------------------------------- | ------------------------------------- |
| Cumulative Value                          | double              | Loyalty Program Member Attribute Value | Cumulative Value                      |
| Current Value                             | string              | Loyalty Program Member Attribute Value | Current Value                         |
| End Date                                  | date                | Loyalty Program Member Attribute Value | End Date                              |
| LastResetDate                             | date                | Loyalty Program Member Attribute Value | Last Reset Date                       |
| Loyalty Program Member Attribute Value ID | id                  | Loyalty Program Member Attribute Value | Loyalty Pgm Member Attribute Value Id |
| Loyalty Program Engagement Attribute ID   | reference           | Loyalty Program Member Attribute Value | Loyalty Program Engagement Attribute  |
| Loyalty Program Member ID                 | reference           | Loyalty Program Member Attribute Value | Loyalty Program Member                |
| Name                                      | string              | Loyalty Program Member Attribute Value | Name                                  |
| Reset Count                               | int                 | Loyalty Program Member Attribute Value | Reset Count                           |
| Start Date                                | date                | Loyalty Program Member Attribute Value | Start Date                            |
