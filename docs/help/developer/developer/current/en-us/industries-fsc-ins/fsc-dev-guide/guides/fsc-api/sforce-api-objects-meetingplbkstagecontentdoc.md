---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4bd5857ddc86fd36855c54dcc12b044d54ebf25104eb4ff5da98e7ba9e0b5c75
title: MeetingPlbkStageContentDoc
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-meetingplbkstagecontentdoc.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-meetingplbkstagecontentdoc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e491be0ab048371ee0db43d3392e64d93d680f90fb60a984ebc2ed13af4e0a2
products:
  - Financial Services
---

# MeetingPlbkStageContentDoc

Represents a document attached to a meeting playbook. It stores meeting-specific details, such as applicable stages and an AI-generated summary. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`

## Fields

### AiSummary

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Stores the generated AI summary.

### ContentDocumentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Stores a document that has been uploaded to a library in Salesforce CRM Content or Salesforce Files.

### DocumentType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Represents the type of file being uploaded or attached.

### ExtractedText

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Stores the plain text extracted from a document.

### IsGenerateAiSummary

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether to generate an AI summary of the document.

### IsIncludeInClientPacket

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether to include this document in the client packet.

### IsIncludeInMeetingBrief

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether to include this document in the meeting brief, making it available to view in all stages.

### IsMeetingNotes

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether this document represents the meeting notes for the playbook stage.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### MeetingPlaybookId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Stores a meeting playbook created from a meeting playbook definition.

### MeetingPlaybookStageId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Represents a stage in a meeting playbook, created from a meeting playbook definition stage.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: An automatically generated name for this meeting playbook stage content document.

### VoiceRecordingConsents

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The consent statements that a client must acknowledge before a voice recording starts.

