---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c05779845f0b8ff56169d385e4ec5dfd985f80999c5a2f5d74de3eb5af9be5cf
title: "Salesforce CRM: Loyalty Program Partner Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-loy-prog-partner.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-loy-prog-partner.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80bd2ce5277b88df6e520c4ec2caff221ddae2a8c453dfae61f4051665aafb5a
products:
  - Data 360
---
# Salesforce CRM: Loyalty Program Partner Mapping

These data mappings are for the Loyalty Program Partner DLO found in the Loyalty Management bundle of the Salesforce CRM Connector for Data 360. Loyalty program partners offer their products and services to members of the loyalty program. Partners can choose to allow members to accrue or redeem points by purchasing partner products. Partners can also run promotions in collaboration with the loyalty program.

## Data Bundle

- Loyalty Management

## DLO to DMO Mapping

These data mappings relate to the Loyalty Program Partner object included in the Salesforce CRM connector and how that data connects to DMOs. Learn more about the DLOs in the [Loyalty Management Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.248.0.loyalty.meta/loyalty/loyalty_api_overview.htm).

| DLO Field                      | DLO Field Data Type | DMO                     | DMO Field Name             |
| ------------------------------ | ------------------- | ----------------------- | -------------------------- |
| Created Date                   | dateTime            | Loyalty Program Partner | Created Date               |
| Loyalty Program Partner ID     | id                  | Loyalty Program Partner | Loyalty Program Partner Id |
| Last Modified Date             | dateTime            | Loyalty Program Partner | Last Modified Date         |
| Loyalty Program Partner ID     | reference           | Loyalty Program Partner | Partner Account            |
| Loyalty Program ID             | reference           | Loyalty Program Partner | Loyalty Program            |
| Program Partnership Category   | picklist            | Loyalty Program Partner | Loyalty Partner Category   |
| Program Partnership End Date   | date                | Loyalty Program Partner | Partnership End Date       |
| Program Partnership Start Date | date                | Loyalty Program Partner | Partnership Start Date     |
| Status                         | picklist            | Loyalty Program Partner | Loyalty Partner Status     |
| Type                           | picklist            | Loyalty Program Partner | Loyalty Partner Type       |
