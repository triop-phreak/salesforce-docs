---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aeaee5b1240b7fafdb8d5377ca6915d64eaa61f32ce66034cbe4852bc8a2791a
title: Conversation Reason Report Segment Def DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-conversation-reason-report-segment-def-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-conversation-reason-report-segment-def-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ea451c6d602ef41bc9ab9241cbf6ed61b73a02060986d1747756c10b360c1df
products:
  - Data 360
---
# Conversation Reason Report Segment Def DMO

The Conversation Reason Report Segment Def DMO represents a segment definition of a conversation reason report.

## Object API Name

`ssot__ConvReasonReportSegmentDef__dlm`

## Category

Other

## Primary Subject Area

## Primary Key

Conv Reason Report Segment Def ID (`ssot__Id__c`)

## Relationships

None.

## All Fields

| Field Name                              | Field API Name                          | Description                                                                                                                                                           | Data Type |
| --------------------------------------- | --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Conversation Reason Report Definition   | `ssot__ConvReasonReportDefinitionID__c` | A reference ID to the report definition the segment belongs to.                                                                                                       | text      |
| Conversation Reason Report Segment Type | `ssot__ConvRsnRptSegmentTypeID__c`      | A reference ID to the segment type.                                                                                                                                   | text      |
| Conv Reason Report Segment Def ID       | `ssot__Id__c`                           | A unique ID used as the primary key for the conversation reason report segment definition DMO.                                                                        | text      |
| Created Date                            | `ssot__CreatedDate__c`                  | The date the record was created.                                                                                                                                      | dateTime  |
| Data Source                             | `ssot__DateSourceId__c`                 | A reference ID for the logical name for a system that is the source of records identified by the external record ID.                                                  | text      |
| Data Source Object                      | `ssot__DateSourceObjectId__c`           | A reference ID for the logical name of the object where this record came from, whether that is a name of a cloud storage file or another connector’s external object. | text      |
| Internal Organization                   | `ssot__InternalOrganizationId__c`       | A reference ID to the business unit or other internal organization that owns the conversation reason report segment definition.                                       | text      |
| Name                                    | `ssot__Name__c`                         | The name of the conversation reason report segment definition.                                                                                                        | text      |
| SegmentObject                           | `ssot__SegmentObjectName__c`            | The name of the segment object for the conversation reason report segment definition.                                                                                 | text      |
| Target Object                           | `ssot__TargetObjectName__c`             | The name of the target object for the conversation reason report segment definition.                                                                                  | text      |
