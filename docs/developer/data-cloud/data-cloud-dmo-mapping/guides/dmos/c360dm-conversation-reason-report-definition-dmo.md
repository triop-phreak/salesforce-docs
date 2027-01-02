---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e308ee17dad5d004c2ffddd4218e38f6243362cf944cfb904d272fc6a654e91
title: Conversation Reason Report Definition DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-conversation-reason-report-definition-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-conversation-reason-report-definition-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96e1f908666c67623c685f3ce3443c7c8a7c5670d9ca688a8edae97e7db0b23e
products:
  - Data 360
---
# Conversation Reason Report Definition DMO

The Conversation Reason Report Definition DMO represents an overview of the conversational data structure, including groups of conversation reasons and excerpts.

## Object API Name

`ssot__ConversationReasonReportDefinition__dlm`

## Category

Other

## Primary Subject Area

## Primary Key

Conversation Reason Report Definition Id (`ssot__Id__c`)

## Relationships

None.

## All Fields

| Field Name                               | Field API Name                         | Description                                                                                                                                                          | Data Type |
| ---------------------------------------- | -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Conversation Reason Status Code          | `ssot__ConversationReasonRptStatus__c` | The conversation reason status code for the report                                                                                                                   | text      |
| Conversation Reason Report Definition ID | `ssot__Id__c`                          | A unique ID used as the primary key for the conversation reason category DMO                                                                                         | text      |
| Created Date                             | `ssot__CreatedDate__c`                 | The date the record was created                                                                                                                                      | dateTime  |
| Data Source                              | `ssot__DateSourceId__c`                | A reference ID for the logical name for a system that is the source of records identified by the external record ID                                                  | text      |
| Data Source Object                       | `ssot__DateSourceObjectId__c`          | A reference ID for the logical name of the object where this record came from, whether that is a name of a cloud storage file or another connector’s external object | text      |
| EndDate                                  | `ssot__EndDateTime__c`                 | The date and time the report ended                                                                                                                                   | dateTime  |
| Internal Organization                    | `ssot__InternalOrganizationId__c`      | A reference ID to the business unit or other internal organization that owns the conversation reason report definition                                               | text      |
| Name                                     | `ssot__Name__c`                        | The name of the conversation reason report definition                                                                                                                | text      |
| Pipeline Run Identifier                  | `ssot__PipelinerunId__c`               | A reference ID to the ML pipeline run identifier.                                                                                                                    | text      |
| Recurring Event Frequency UOM            | `ssot__RecurringEventFrequencyUOM__c`  | The interval that the event reoccurs. Values include Secondly, Minutely, Hourly, Daily, Weekly, Monthly, Yearly, and No Refresh.                                     | text      |
| StartDate                                | `ssot__StartDateTime__c`               | The date and time the report started.                                                                                                                                | dateTime  |
