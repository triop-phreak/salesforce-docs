---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac25585530fe7ac2903600a65ab64902774088020fd08380d045b2796e7adc39
title: "Salesforce CRM: Loyalty Tier Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-loy-tier.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-loy-tier.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a6e6f870fbb43995d9050078ced1a4cb55a6dfc7d6de352971299504512ad23
products:
  - Data 360
---
# Salesforce CRM: Loyalty Tier Mapping

These data mappings are for the Loyalty Tier DLO found in the Loyalty Management bundle of the Salesforce CRM Connector for Data 360. Tiers are used to categorize members based on their engagement with the loyalty program. The rewards and benefits offered to members can differ based on their assigned tier.

## Data Bundle

- Loyalty Management

## DLO to DMO Mapping

These data mappings relate to the Loyalty Tier object included in the Salesforce CRM connector and how that data connects to DMOs. Learn more about the DLOs in the [Loyalty Management Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.248.0.loyalty.meta/loyalty/loyalty_api_overview.htm).

| DLO Field          | DLO Field Data Type | DMO          | DMO Field Name     |
| ------------------ | ------------------- | ------------ | ------------------ |
| Created Date       | dateTime            | Loyalty Tier | Created Date       |
| Loyalty Tier ID    | id                  | Loyalty Tier | Loyalty Tier Id    |
| Last Modified Date | dateTime            | Loyalty Tier | Last Modified Date |
| Tier Name          | string              | Loyalty Tier | Name               |
| Tier Group ID      | reference           | Loyalty Tier | Loyalty Tier Group |
