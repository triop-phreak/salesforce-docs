---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17f185faa5d87af544b51485c31cc493d2dbc0e23b44239b6b8cd88833908c38
title: Contact Point Digital ID DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-contact-point-digitalId-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-contact-point-digitalId-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d26e03f311291a23466cd53267fd590466e7831f2a959180b518715e790db61
products:
  - Data 360
---
# Contact Point Digital ID DMO

The Contact Point Digital ID DMO represents enabling customers to ingest, harmonize, and activate various types of digital identifiers along with their values. This object supports known and anonymous first-party identifiers.

## Object API Name

`ssot__ContactPointDigitalId__dlm`

## Category

Other

## Primary Subject Area

Contact

## Primary Key

`Contact Point Digital ID (ssot__Id__c)`

## Relationships

| DMO Label                | DMO Field Label | Cardinality       | Related DMO Label | Related DMO Field Label |
| ------------------------ | --------------- | ----------------- | ----------------- | ----------------------- |
| Contact Point Digital Id | Individual      | Many To One (N:1) | Individual        | Individual ID           |

## All Fields

| Label                    | API Name                          | Description                                                                                                                                                                                            | Data Type |
| ------------------------ | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------- |
| Contact Point Digital Id | `ssot__Id__c`                     | A unique ID used as the primary key for the contact point Digital Id DMO. This is a required field that needs to be mapped in Data Stream.                                                             | text      |
| Individual               | `ssot__IndividualId__c`           | A unique digital identifier assigned to a person whose identity is unknown. **Tip**: This ID is the same as the one used in the individual object.                                                     | text      |
| Data Source              | `ssot__DataSourceId__c`           | A reference ID for the logical name for a system that is the source of records identified by external record ID.                                                                                       | text      |
| Data Source Object       | `ssot__DataSourceObjectId__c`     | A reference ID for the logical name of the object where this record came from, whether that is the name of a cloud storage file or another connector’s external object.                                | text      |
| Digital Id Type          | `ssot__DigitalIdType__c`          | This represents the “type” of 1P (1st party) digital tracking identifier, for example a Google ID, a Meta Id or any other digital Id. This is a required field that needs to be mapped in Data Stream. | text      |
| Digital Id Type Alias    | `ssot__DigitalIdTypeAliasName__c` | The equivalent alias for the digital type                                                                                                                                                              | text      |
| Digital Id Value         | `ssot__DigitalIdValueText__c`     | The value that corresponds to the digital Id type which is the tracking ID assigned by any platform such as Google or Meta.                                                                            | text      |
| Internal Organization    | `ssot__InternalOrganizationId__c` | A reference ID to the business unit or other internal organization that owns the business account.                                                                                                     | text      |
