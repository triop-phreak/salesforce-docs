---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 163ae9503ba64692b5ec6c48337712b2dcdbc41150494eaf3275730003d8ceb2
title: Document Attachment Downloads Event Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/eventlogfile-event-types/object-eventlogfile-documentattach.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-documentattach.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9be524e90932b1e3594cd5ac9cfb2c06dc5e83bc417a469a097b68386632aa5f
products:
  - Salesforce Platform
---

# Document Attachment Downloads Event Type

Document Attachment Downloads events contain details of document and attachment downloads.

For details about event monitoring, see the [Trailhead Event Monitoring module](https://trailhead.salesforce.com/en/modules/event_monitoring/units/event_monitoring_intro) or [REST API Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

## Fields

### ENTITY_ID

- **Type**: Id
- **Description**: The 15-character ID of the entity that’s associated with the document or attachment.

### EVENT_TYPE

- **Type**: String
- **Description**: The type of event. The value is always `DocumentAttachmentDownoads`.

### FILE_TYPE

- **Type**: String
- **Description**: The type of the file or attachment.

### ORGANIZATION_ID

- **Type**: Id
- **Description**: The 15-character ID of the organization.
- **Example**: `00D000000000123`

### REQUEST_ID

- **Type**: String
- **Description**: The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same `REQUEST_ID`.
- **Example**: `3nWgxWbDKWWDIk0FKfF5DV`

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
