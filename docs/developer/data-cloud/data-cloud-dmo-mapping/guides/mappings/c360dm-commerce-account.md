---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52d48b19a1bf815ea2adffd980edc41263278c70bc71c83987165f56e6989725
title: "Commerce: Account Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-commerce-account.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-commerce-account.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d172fd223170b988eb8fc5bf22461b2e0a1b8e1d9dd89d5e3c24bcda5fffed98
products:
  - Data 360
---
# Commerce: Account Mapping

After a data stream is deployed, the Commerce data bundle automatically maps data from Commerce Cloud to data model objects (DMO)s in Data 360. Account data indicates how a shopper interacts with a store. For example, billing and shipping information.

## DLO to DMO Mapping

These data mappings relate to the Account object included in the Salesforce Commerce connector and how that data connects to DMOs.

| DLO Field        | DLO Field Data Type | DMO     | DMO Field Name   |
| ---------------- | ------------------- | ------- | ---------------- |
| Id               | ID                  | Account | id               |
| AccountNumber    | string              | Account | AccountNumber    |
| Description      | textarea            | Account | Description      |
| LastActivityDate | date                | Account | LastActivityDate |
| Name             | string              | Account | Name             |
| ParentId         | picklist            | Account | ParentAccountId  |
| Type             | picklist            | Account | AccountTypeId    |
| CreatedDate      | dateTime            | Account | CreatedDate      |
| LastModifiedDate | dateTime            | Account | LastModifiedDate |
