---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 712384621775e12deac867c47e2c59dd0e41f26feb53a4cc6517510f7cdff57d
title: "Salesforce CRM: Person Life Event Mappings"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-fsc-perlife-event.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-fsc-perlife-event.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 246e8870982e3de2fbafd10630beed218af94e27083be476bbc3fb2026c974e5
products:
  - Data 360
---
# Salesforce CRM: Person Life Event Mappings

These data mappings are for the PersonLifeEvent DLO found in Financial Services Cloud bundle of the Salesforce CRM Connector for Data 360.

## Usage and Data Bundle

Bundle:

- Financial Services Cloud

## DLO to DMO Mapping

These data mappings relate to the PersonLifeEvent object included in the Salesforce CRM connector and how that data connects to DMOs.

| DLO Field       | DLO API Name | DLO Field Data Type | DMO               | DMO Field Name              |
| --------------- | ------------ | ------------------- | ----------------- | --------------------------- |
| ExpirationDate  |              | dateTime            | Person Life Event | Event Expiry Date           |
| Id              |              | id                  | Person Life Event | Person Life Event Id        |
| PrimaryPersonId |              | text                | Person Life Event | Individual                  |
| IsExpired       |              | boolean             | Person Life Event | IsEventExpired              |
| EventDate       |              | dateTime            | Person Life Event | Person Life Event Date Time |
| EventType       |              | picklist            | Person Life Event | Person Life Event TYpe      |
