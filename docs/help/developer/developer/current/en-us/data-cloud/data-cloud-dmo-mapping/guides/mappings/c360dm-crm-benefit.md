---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21f9966fb563bc7f1ea276b9e80dcc6c954734232534622bc3cbed605b835b1f
title: "Salesforce CRM: Benefit Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-benefit.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-benefit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e913b0025bc87c677d91a2f3df1712f1e2c0e27c8788fddd94abc850d42ff39
products:
  - Data 360
---
# Salesforce CRM: Benefit Mapping

These data mappings are for the Benefit DLO found in the Loyalty Management bundle of the Salesforce CRM Connector for Data 360. Benefits are offered to members of a loyalty program. Benefits can be offered to members based on their assigned tier or based on their engagement.

## Data Bundle

- Loyalty Management

## DLO to DMO Mapping

These data mappings relate to the Benefit object included in the Salesforce CRM connector and how that data connects to DMOs. Learn more about the DLOs in the [Loyalty Management Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.248.0.loyalty.meta/loyalty/loyalty_api_overview.htm).

| DLO Field            | DLO Field Data Type | DMO             | DMO Field Name        |
| -------------------- | ------------------- | --------------- | --------------------- |
| Benefit ID Date      | id                  | Loyalty Benefit | Benefit Id            |
| Benefit Name         | string              | Loyalty Benefit | Name                  |
| Benefit Type ID Date | reference           | Loyalty Benefit | Loyalty Benefit Type  |
| Created Date         | dateTime            | Loyalty Benefit | Created Date          |
| Last Modified Date   | dateTime            | Loyalty Benefit | Last Modified Date    |
| Unit of Measure ID   | reference           | Loyalty Benefit | Loyalty Benefit UOM   |
| Value                | double              | Loyalty Benefit | Loyalty Benefit Value |
