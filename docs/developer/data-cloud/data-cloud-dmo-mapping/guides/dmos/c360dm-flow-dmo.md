---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54ded01f14771d895d61f6a9b4bd5c53f3c308cc4808352d6c4c1b7620c96bd2
title: Flow DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-flow-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-flow-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c939158ea252e44e1801c4a3ca51eb3ca04c86e93723b436d2905a7a7699a5ed
products:
  - Data 360
---
# Flow DMO

The Flow DMO represents the details about a flow business process.

## Object API Name

`ssot__Flow__dlm`

## Category

Other

## Primary Subject Area

Engagement

## Primary Key

Flow ID (`ssot__Id__c`)

## Relationships

| Object       | Field             | Cardinality       | Related Object | Related Field |
| ------------ | ----------------- | ----------------- | -------------- | ------------- |
| Flow         | Associated Record | Many to One (N:1) | Campaign       | Campaign ID   |
| Flow Version | Flow              | Many to One (N:1) | Flow           | Flow ID       |

## All Fields

| Field Name        | Field API Name                     | Description                                            | Data Type |
| ----------------- | ---------------------------------- | ------------------------------------------------------ | --------- |
| Associated Record | `ssot__Flow.AssociatedRecordId__c` | A reference ID to the record associated with the flow. | text      |
| Description       | `ssot__Description__c`             | The description of the flow.                           | text      |
| Flow ID           | `ssot__Id__c`                      | A unique ID used as primary key for the Flow DMO.      | text      |
| Name              | `ssot__Name__c`                    | The name of the flow.                                  | text      |
