---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea58273535face578886883b70707647751373ed1188db14a84e7ddd1450aed0
title: "Salesforce CRM: Financial Account Role Mappings"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-fsc-finacct-role.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-fsc-finacct-role.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 76168dfef4d734c63166d897bc35d0002420d5569b553477e0a8846d5dbaf97e
products:
  - Data 360
---
# Salesforce CRM: Financial Account Role Mappings

These data mappings are for the FinancialAccountRole DLO found in Financial Services Cloud bundle of the Salesforce CRM Connector for Data 360.

## Usage and Data Bundle

Bundle:

- Financial Services Cloud

## DLO to DMO Mapping

These data mappings relate to the FinancialAccountRole object included in the Salesforce CRM connector and how that data connects to DMOs.

| DLO Field        | DLO API Name                   | DLO Field Data Type | DMO                     | DMO Field Name             |
| ---------------- | ------------------------------ | ------------------- | ----------------------- | -------------------------- |
| Related Contact  | `FinServ__RelatedContact__c`   | reference           | Financial Account Party | Contact                    |
| Related Account  | `FinServ__RelatedAccount__c`   | reference           | Financial Account Party | Account                    |
| Financia Account | `FinServ__FinancialAccount__c` | reference           | Financial Account Party | Financial Account          |
| Role             | `FinServ__Role__c`             | picklist            | Financial Account Party | Financial Account Role     |
| Id               |                                | Id                  | Financial Account Party | Financial Account Party Id |
| Name             |                                | text                | Financial Account Party | Name                       |
| Active           | `FinServ__Active__c`           | checkbox/boolean    | Financial Account Party | Active                     |
