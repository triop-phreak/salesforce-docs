---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b66965cacf43f80c8c7a5c1940c5b9265fedb1571d9ea4b9fe20beb033ea2752
title: "Salesforce CRM: Alert Mappings"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-fsc-alert.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-fsc-alert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90a2821927830f270efeffb0d0d1f1597d6c9280a1ed60d053277d3c9fa4dfb2
products:
  - Data 360
---
# Salesforce CRM: Alert Mappings

These data mappings are for the Alert DLO found in the Financial Services Cloud bundle of the Salesforce CRM Connector for Data 360.

## Usage and Data Bundle

Bundle:

- Financial Services Cloud

## DLO to DMO Mapping

These data mappings relate to the Alert object included in the Salesforce CRM connector and how that data connects to DMOs.

| DLO Field          | DLO API Name                     | DLO Field Data Type | DMO          | DMO Field Name        |
| ------------------ | -------------------------------- | ------------------- | ------------ | --------------------- |
| Account            | `FinServ__Account__c`            | text                | Record Alert | Account               |
| Active             | `FinServ__Active__c`             | checkbox            | Record Alert | Active                |
| Id                 |                                  | id                  | Record Alert | Record Alert Id       |
| Message            | `FinServ__Message__c`            | text                | Record Alert | Message               |
| MessageDescription | `FinServ__MessageDescription__c` | text                | Record Alert | Description           |
| Name               |                                  | text                | Record Alert | Name                  |
| Priority           | `FinServ__Priority__c`           | picklist            | Record Alert | Record Alert Priority |
| Severity           | `FinServ__Severity__c`           | picklist            | Record Alert | Record Alert Severity |
