---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6032b85a47c1711751feeb0eb23e7678fcb9db30ae3cf6af8baa10bcb0d0b47c
title: "Salesforce CRM: Group Member Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-cloud-group-member.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-cloud-group-member.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb9b9a2b0a4aa3300e7561f5412574040cc93e920950bd810a8475034cc42658
products:
  - Data 360
---
# Salesforce CRM: Group Member Mapping

These data mappings are for the GroupMember DLO found in the Services bundle of the Salesforce CRM Connector for Data 360.

## Usage and Data Bundle

These mappings are used to power Service Intelligence visualizations of contact center performance metrics.

Bundle:

- Service Cloud

## DLO to DMO Mapping

These data mappings relate to the Group Member object included in the Salesforce CRM connector and how that data connects to DMOs.

| DLO Field       | DLO Field API Name | DLO Field Data Type | DMO        | DMO Field                  | Additional Details |
| --------------- | ------------------ | ------------------- | ---------- | -------------------------- | ------------------ |
| Group ID        | `GroupId__c`       | text                | User Group | User Group                 |                    |
| Group Member ID | `Id__c`            | text                | User Group | User Group Relationship ID | Primary Key        |
