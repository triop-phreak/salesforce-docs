---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92313c67ef3680fc5b95beb4d40aadc8ce31b84b5d443194f9d441b57272bc5c
title: "Salesforce CRM: Opportunity Contact Role Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-crm-opportunity-contact-role.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-crm-opportunity-contact-role.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da78b99fa359b828452e9a9aa3976da8c6c88da37fc26aaa1a16bec6652554bb
products:
  - Data 360
---
# Salesforce CRM: Opportunity Contact Role Mapping

These data mappings are for the Opportunity Contact Role DLO found in the Sales bundle of the Salesforce CRM Connector for Data 360.

## Data Bundle

Sales Cloud

## DLO to DMO Mapping

These data mappings relate to the OpportunityContactRole object included in the Salesforce CRM connector and how that data connects to DMOs.

| DLO Field       | DLO Field API Name | DLO Field Data Type | DMO                 | DMO Field Name           | Additional Details |
| --------------- | ------------------ | ------------------- | ------------------- | ------------------------ | ------------------ |
| Contact ID      | `ContactId__c`     | text                | Opportunity Contact | Account Contact          |                    |
| Contact Role ID | `Id__c`            | text                | Opportunity Contact | Opportunity Contact Id   | Primary Key        |
| Opportunity ID  | `OpportunityId__c` | text                | Opportunity Contact | Opportunity              |                    |
| Primary         | `IsPrimary__c`     | text                | Opportunity Contact | Is Primary               |                    |
| Role            | `Role__c`          | text                | Opportunity Contact | Opportunity Contact Role |                    |
