---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28699f11ccd74092abb5dadc007a3f42d4f5f19103c58149c3c44867d983ff44
title: "Salesforce CRM: Loyalty Partner Product Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-loy-partner-prod.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-loy-partner-prod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48524f1c97e73841dcc3ca696c2f1b89630ef2017e7dd6d8fe799641ff9b57d0
products:
  - Data 360
---
# Salesforce CRM: Loyalty Partner Product Mapping

These data mappings are for the Loyalty Partner Product DLO found in the Loyalty Management bundle of the Salesforce CRM Connector for Data 360. This data refers to a product or service offered by a partner of the loyalty program to members of the loyalty program. Members can accrue or redeem points by purchasing partner products or services.

## Data Bundle

- Loyalty Management

## DLO to DMO Mapping

These data mappings relate to the Loyalty Partner Product object included in the Salesforce CRM connector and how that data connects to DMOs. Learn more about the DLOs in the [Loyalty Management Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.248.0.loyalty.meta/loyalty/loyalty_api_overview.htm).

| DLO Field                  | DLO Field Data Type | DMO                     | DMO Field Name             |
| -------------------------- | ------------------- | ----------------------- | -------------------------- |
| Created Date               | dateTime            | Loyalty Partner Product | Created Date               |
| Loyalty Partner Product ID | id                  | Loyalty Partner Product | Loyalty Partner Product Id |
| Last Modified Date         | dateTime            | Loyalty Partner Product | Last Modified Date         |
| Loyalty Program Partner ID | reference           | Loyalty Partner Product | Loyalty Program Partner    |
| Start Date                 | date                | Loyalty Partner Product | Start Date                 |
| End Date                   | date                | Loyalty Partner Product | End Date                   |
