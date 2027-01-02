---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9084f1fada45684f6ca53e5048b3bd78e0016162bf5284a22850223df55d3f83
title: "Salesforce CRM: Member Benefit Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-member-benefit.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-member-benefit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ccf96eb2473a5d568a8b16906e03d90da5f9fb1f9fe1fb6f0efcadab005bd0a
products:
  - Data 360
---
# Salesforce CRM: Member Benefit Mapping

These data mappings are for the Journal type DLO found in the Loyalty Management bundle of the Salesforce CRM Connector for Data 360. A benefit that has been assigned to a member. Members are assigned benefits based on their tier or based on their engagement with the loyalty program.

## Data Bundle

- Loyalty Management

## DLO to DMO Mapping

These data mappings relate to the Journal type object included in the Salesforce CRM connector and how that data connects to DMOs. Learn more about the DLOs in the [Loyalty Management Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.248.0.loyalty.meta/loyalty/loyalty_api_overview.htm).

| DLO Field          | DLO Field Data Type | DMO           | DMO Field Name         |
| ------------------ | ------------------- | ------------- | ---------------------- |
| Benefit ID         | reference           | MemberBenefit | Loyalty Benefit        |
| Created Date       | dateTime            | MemberBenefit | Created Date           |
| Member Benefit ID  | id                  | MemberBenefit | Member Benefit Id      |
| End Date           | date                | MemberBenefit | End Date               |
| Last Modified Date | dateTime            | MemberBenefit | Last Modified Date     |
| Member ID          | reference           | MemberBenefit | Loyalty Program Member |
| Start Date         | date                | MemberBenefit | Start Date             |
| Status             | picklist            | MemberBenefit | Member Benefit Status  |
