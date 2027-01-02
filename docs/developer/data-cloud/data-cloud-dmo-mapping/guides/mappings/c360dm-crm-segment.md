---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6e16cca1a73894738d420410c918b5cd29288dac75af8cc67101cf589b08563
title: "Salesforce CRM: Segment Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-segment.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-segment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61bd723b2a170075ab7f5f44a7065d0db781d78826bb6c0933a8c935ada38aed
products:
  - Data 360
---
# Salesforce CRM: Segment Mapping

These data mappings are for the Segment DLO found in the Loyalty Management bundle of the Salesforce CRM Connector for Data 360. Segments in Data 360 are used to determine the target audience for promotions and used to determine the type of rewards provided to members.

## Data Bundle

- Loyalty Management

## DLO to DMO Mapping

These data mappings relate to the Segment object included in the Salesforce CRM connector and how that data connects to DMOs. Learn more about the DLOs in the [Loyalty Management Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.248.0.loyalty.meta/loyalty/loyalty_api_overview.htm).

| DLO Field                   | DLO Field Data Type | DMO            | DMO Field Name                    |
| --------------------------- | ------------------- | -------------- | --------------------------------- |
| Description                 | textarea            | Market Segment | Description                       |
| Include Criteria            | textarea            | Market Segment | Include Criteria                  |
| Segment Status Last Updated | dateTime            | Market Segment | Last Status Date                  |
| Segment ID                  | id                  | Market Segment | Market Segment Id                 |
| Publish Status              | picklist            | Market Segment | Market Segment Publication Status |
| Name                        | text                | Market Segment | Name                              |
