---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5531c88e25ce1f866af1445d381b82ea17b69702d552ba7c0bfbac0c7502384b
title: Interest Tag Definition DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-interest-tag-definition-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-interest-tag-definition-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64b3d1ce4b558417f729b114de045d3cb6cbeea1eccb119617547a6d9d314936
products:
  - Data 360
---
# Interest Tag Definition DMO

The Interest Tag Definition DMO represents products, services, and features that a party has expressed interest in.

## API Name

`ssot__InterestTagDefinition__dlm`

## Category

Profile

## Primary Subject Area

Add value

## Primary Key Label

Interest Tag Definition ID (`ssot_Id_c`).

## Relationships

| DMO Label          | DMO Field Label            | Cardinality       | Related DMO Label       | Related DMO Field Label | Data Bundle or Origin    |
| ------------------ | -------------------------- | ----------------- | ----------------------- | ----------------------- | ------------------------ |
| Party Interest Tag | Interest Tag Definition ID | Many To One (N:1) | Interest Tag Definition | ID                      | Financial Services Cloud |

## Fields

| Label                      | API Name                   | Description                               | Data Type | Data Bundle or Origin    |
| -------------------------- | -------------------------- | ----------------------------------------- | --------- | ------------------------ |
| Description                | `ssot__Description__c`     | The interest tag definition. description. | Text      | Financial Services Cloud |
| Interest Tag Definition ID | `ssot__Id__c`              | The primary key.                          | Text      | Financial Services Cloud |
| Interest Tag Type          | `ssot__InterestTagType__c` | The interest tag definition type.         | Text      | Financial Services Cloud |
| Name                       | `ssot__Name__c`            | The interest tag definition name.         | Text      | Financial Services Cloud |
