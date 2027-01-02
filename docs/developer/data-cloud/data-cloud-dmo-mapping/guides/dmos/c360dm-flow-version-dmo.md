---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 964e02141f82feca64d281c05317bbeb369beb72854e93a217044663d23e4fe0
title: Flow Version DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-flow-version-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-flow-version-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 73ec742fa461761ca2915ffb9aaab51783f8076e905ec0564e6bce5e2ef595b3
products:
  - Data 360
---
# Flow Version DMO

The Flow Version DMO represents the details about a version of a flow.

## Object API Name

`ssot__FlowVersion__dlm`

## Category

Other

## Primary Subject Area

Engagement

## Primary Key

Flow Version ID (`ssot__Id__c`)

## Relationships

| Object       | Field        | Cardinality       | Related Object | Related Field   |
| ------------ | ------------ | ----------------- | -------------- | --------------- |
| Flow Element | Flow Version | Many to One (N:1) | Flow Version   | Flow Version ID |
| Flow Run     | Flow Version | Many to One (N:1) | Flow Version   | Flow Version ID |
| Flow Version | Flow         | Many to One (N:1) | Flow           | Flow ID         |

## All Fields

| Field Name      | Field API Name           | Description                                                 | Data Type |
| --------------- | ------------------------ | ----------------------------------------------------------- | --------- |
| Flow            | `ssot__FlowId__c`        | A reference ID to the parent flow of the flow version.      | text      |
| Flow Version ID | `ssot__Id__c`            | A unique ID used as a primary key for the Flow Version DMO. | text      |
| Version Number  | `ssot__VersionNumber__c` | The version number of the flow version.                     |           |
