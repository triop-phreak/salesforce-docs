---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7cb1ee46b3c548bd01a01b3df3c24695abc63254d0c697e0eec5604e93d11764
title: "Salesforce CRM: Securities Mappings"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-fsc-securities.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-fsc-securities.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f9bd748516daaa095fd673ce68aaa6d6d2261b47765a3b73022bde9269bd812
products:
  - Data 360
---
# Salesforce CRM: Securities Mappings

These data mappings are for the Securities DLO found in Financial Services Cloud bundle of the Salesforce CRM Connector for Data 360.

## Usage and Data Bundle

Bundle:

- Financial Services Cloud

## DLO to DMO Mapping

These data mappings relate to the Securities object included in the Salesforce CRM connector and how that data connects to DMOs.

| DLO Field | DLO API Name       | DLO Field Data Type | DMO                | DMO Field Name |
| --------- | ------------------ | ------------------- | ------------------ | -------------- |
| Id        |                    | id                  | Financial Security | Security Id    |
| Name      |                    | text                | Financial Security | Name           |
| Price     | `FinServ__Price_c` | currency            | Financial Security | Price          |
