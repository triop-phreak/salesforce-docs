---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4919da3f34da0e384977071ea734388566089b4af8b3c40f181f46f93ce50025
title: Content Document Link Event Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/eventlogfile-event-types/object-eventlogfile-contentdocument.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-contentdocument.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4defa01e77f0b67eb8316e17d9efab59693b624a417308ac3a4ac895cfbe9188
products:
  - Salesforce Platform
---

# Content Document Link Event Type

Content Document Link events contain sharing information for content documents.

For details about event monitoring, see the [Trailhead Event Monitoring module](https://trailhead.salesforce.com/en/modules/event_monitoring/units/event_monitoring_intro) or [REST API Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

## Fields

### DOCUMENT_ID

- **Type**: Id
- **Description**: The 15-character ID of the document that’s being shared.

### EVENT_TYPE

- **Type**: String
- **Description**: The type of event. The value is always `ContentDocumentLink`.

### ORGANIZATION_ID

- **Type**: Id
- **Description**: The 15-character ID of the organization.
- **Example**: `00D000000000123`

### REQUEST_ID

- **Type**: String
- **Description**: The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same `REQUEST_ID`.
- **Example**: `3nWgxWbDKWWDIk0FKfF5DV`

### SHARED_WITH_ENTITY_ID

- **Type**: Id
- **Description**: Who the document was shared with.

### SHARING_OPERATION

- **Type**: String
- **Description**: The type of sharing operation on the document.
- **Possible values**:

  - `INSERT`
  - `UPDATE`
  - `DELETE`

### SHARING_PERMISSION

- **Type**: String
- **Description**: What permissions the document was shared with.
- **Possible values**:

  - `V` - Viewer
  - `C` - Collaborator
  - `I` - Inferred—that is, the sharing permissions were inferred from a relationship between the viewer and document. For example, a document’s owner has a sharing permission to the document itself. Or, a document can be a part of a content collection, and the viewer has sharing permissions to the collection rather than explicit permissions to the document directly.

### TIMESTAMP

- **Type**: String
- **Description**: The access time of Salesforce services in GMT.
- **Example**: `20130715233322.670`

### TIMESTAMP_DERIVED

- **Type**: DateTime
- **Description**: The access time of Salesforce services in ISO8601-compatible format (`YYYY-MM-DDTHH:MM:SS.sssZ`). The timezone is GMT.
- **Example**: `2015-07-27T11:32:59.555Z`

### USER_ID

- **Type**: Id
- **Description**: The 15-character ID of the user who’s using Salesforce services through the UI or the API.
- **Example**: `00530000009M943`

### USER_ID_DERIVED

- **Type**: Id
- **Description**: The 18-character case-insensitive ID of the user who’s using Salesforce services through the UI or the API.
- **Example**: `00590000000I1SNIA0`
