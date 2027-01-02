---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25b4054f9ff248ce6332403679ba930db92bd522983a295ea7cd15898af21350
title: Skill DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-skill-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-skill-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce89b73cfd15802190798b79367ef882ed8bf80677f2f1a0503bb84fb6d37af3
products:
  - Data 360
---
# Skill DMO

The Skill DMO represents the proficiency, competence, or expertise an employee has, which is valuable to the organization's mission.

## Object API Name

`ssot__Skill__dlm`

## Category

Other

## Primary Subject Area

## Primary Key

Skill Id (`ssot__Id__c`)

## Relationships

| Object           | Field | Cardinality      | Related Object | Related Field |
| ---------------- | ----- | ---------------- | -------------- | ------------- |
| Agent Work Skill | Skill | Many To One: N:1 | Skill          | Skill ID      |

## All Fields

| Field Name            | Field API Name                    | Description                                                                                                                                                           | Data Type |
| --------------------- | --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Data Source           | `ssot__DataSourceId__c`           | A reference ID for the logical name for a system that is the source of records identified by external record ID.                                                      | text      |
| Data Source Object    | `ssot__DataSourceObjectId__c`     | A reference ID for the logical name of the object where this record came from, whether that is a name of a cloud storage file or another connector’s external object. | text      |
| Internal Organization | `ssot__InternalOrganizationId__c` | A reference ID to the business unit or other internal organization that owns the service presence status.                                                             | text      |
| Name                  | `ssot__Name__c`                   | The name of the skill.                                                                                                                                                | text      |
| Skill ID              | `ssot__Id__c`                     | A unique ID used as the primary key for the skill DMO.                                                                                                                | text      |
