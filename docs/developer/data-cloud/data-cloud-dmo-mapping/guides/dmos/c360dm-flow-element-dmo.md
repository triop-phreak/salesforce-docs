---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97a918c04fbbaa1797079beabb9c6255122dbb987ff62ac03655d0820ed1733b
title: Flow Element DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-flow-element-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-flow-element-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44faa5396027004ee71702378b9c0349ee52dbe92bcea1b0187fbd35597b5843
products:
  - Data 360
---
# Flow Element DMO

The Flow Element DMO represents the details about a single element within a flow version.

## Object API Name

`ssot__FlowElement__dlm`

## Category

Other

## Primary Subject Area

Engagement

## Primary Key

Flow Element ID (`ssot__Id__c`)

## Relationships

| Object             | Field        | Cardinality       | Related Object | Related Field   |
| ------------------ | ------------ | ----------------- | -------------- | --------------- |
| Bulk Email Message | Flow Element | Many to One (N:1) | Flow Element   | Flow Element ID |
| Flow Element       | Flow Version | Many to One (N:1) | Flow Version   | Flow Version ID |
| Flow Element Run   | Flow Element | Many to One (N:1) | Flow Element   | Flow Element ID |

## All Fields

| Field Name      | Field API Name           | Description                                                        | Data Type |
| --------------- | ------------------------ | ------------------------------------------------------------------ | --------- |
| Flow Element ID | `ssot__Id__c`            | A unique ID used as primary key for the Flow Element DMO.          | text      |
| Flow Version    | `ssot__FlowVersionId__c` | A reference ID to the associated flow version of the flow element. | text      |
| Name            | `ssot__Name__c`          | The name of the flow element.                                      | text      |
