---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56b734cb4c0369d2116a5622539a38bb41f8b810fe38633b34562abaff27cc71
title: "Salesforce CRM: Loyalty Program Engagement Attribute Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-loy-prog-eng-att.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-loy-prog-eng-att.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b0231324913910a801802ae789bdca2ae32183ee062d1a0ec3d173f6eed336c
products:
  - Data 360
---
# Salesforce CRM: Loyalty Program Engagement Attribute Mapping

These data mappings are for the Loyalty Program Engagement Attribute DLO found in the Loyalty Management bundle of the Salesforce CRM Connector for Data 360. An engagement attribute is used to track a member’s long-term behavior. For example, an attribute can track a member’s cumulative monthly spend or the number of times the member has logged in to the company’s shopping app.

## Data Bundle

- Loyalty Management

## DLO to DMO Mapping

These data mappings relate to the Loyalty Program Engagement Attribute object included in the Salesforce CRM connector and how that data connects to DMOs. Learn more about the DLOs in the [Loyalty Management Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.248.0.loyalty.meta/loyalty/loyalty_api_overview.htm).

| DLO Field                               | DLO Field Data Type | DMO                                  | DMO Field Name                          |
| --------------------------------------- | ------------------- | ------------------------------------ | --------------------------------------- |
| Default Value                           | string              | Loyalty Program Engagement Attribute | Default Value                           |
| Description                             | textarea            | Loyalty Program Engagement Attribute | Description                             |
| End Date                                | date                | Loyalty Program Engagement Attribute | End Date                                |
| Loyalty Program ID                      | reference           | Loyalty Program Engagement Attribute | Loyalty Program                         |
| Loyalty Program Engagement Attribute ID | id                  | Loyalty Program Engagement Attribute | Loyalty Program Engagement Attribute Id |
| Maximum Reset Count Per Period          | int                 | Loyalty Program Engagement Attribute | Maximum Reset Count Per Period          |
| Name                                    | string              | Loyalty Program Engagement Attribute | Name                                    |
| Reset Value On                          | string              | Loyalty Program Engagement Attribute | Reset Value On                          |
| Overwrite Attribute Current Value       | boolean             | Loyalty Program Engagement Attribute | Should Overwrite Attribute Current Val  |
| Start Date                              | date                | Loyalty Program Engagement Attribute | Start Date                              |
| Status                                  | string              | Loyalty Program Engagement Attribute | Status                                  |
| Target Value                            | string              | Loyalty Program Engagement Attribute | Target Value                            |
| Value Reset Frequency                   | picklist            | Loyalty Program Engagement Attribute | Value Reset Frequency                   |
