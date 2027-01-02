---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d90c3790a9717ddd88ae42aea271b206dcd665d2650a1f86de74927da173b15d
title: Content Transfer Event Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/eventlogfile-event-types/object-eventlogfile-contenttransfer.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-contenttransfer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fcd664a2b7307d47373a3cd67cb7630e82610dbf2272ff4a579823a53b9981f8
products:
  - Salesforce Platform
---

# Content Transfer Event Type

Content Transfer events contain information about content transfer events, such as downloads, uploads, and previews. This information includes events performed on files and attachments to records.

For details about event monitoring, see the [Trailhead Event Monitoring module](https://trailhead.salesforce.com/en/modules/event_monitoring/units/event_monitoring_intro) or [REST API Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

## Fields

### DOCUMENT_ID

- **Type**: Id
- **Description**: The 15-character ID of the document that’s being shared.

### DOCUMENT_ID_DERIVED

- **Type**: Id
- **Description**: The 18-character case-insensitive ID of the document that’s being shared.

### EVENT_TYPE

- **Type**: String
- **Description**: The type of event. The value is always `ContentTransfer`.

### FILE_PREVIEW_TYPE

- **Type**: String
- **Description**: The content type of the file preview.

### FILE_TYPE

- **Type**: String
- **Description**: The content type of the file version.

### ORGANIZATION_ID

- **Type**: Id
- **Description**: The 15-character ID of the organization.
- **Example**: `00D000000000123`

### REQUEST_ID

- **Type**: String
- **Description**: The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same `REQUEST_ID`.
- **Example**: `3nWgxWbDKWWDIk0FKfF5DV`

### SIZE_BYTES

- **Type**: Number
- **Description**: The size of the file transfer, in bytes.

### TIMESTAMP

- **Type**: String
- **Description**: The access time of Salesforce services in GMT.
- **Example**: `20130715233322.670`

### TIMESTAMP_DERIVED

- **Type**: DateTime
- **Description**: The access time of Salesforce services in ISO8601-compatible format (`YYYY-MM-DDTHH:MM:SS.sssZ`). The timezone is GMT.
- **Example**: `2015-07-27T11:32:59.555Z`

### TRANSACTION_TYPE

- **Type**: String
- **Description**: The operation that was performed, including operations on files and attachments to records. For example, you can track operations in the Attachments related list on a case.
- **Possible values**:

  - `VersionDownloadAction` and `VersionDownloadApi` - Represent downloads via the user interface and API respectively.
  - `VersionRenditionDownload` - Represents a file preview action.
  - `saveVersion` - Represents a file that’s being uploaded.

### USER_ID

- **Type**: Id
- **Description**: The 15-character ID of the user who’s using Salesforce services through the UI or the API.
- **Example**: `00530000009M943`

### USER_ID_DERIVED

- **Type**: Id
- **Description**: The 18-character case-insensitive ID of the user who’s using Salesforce services through the UI or the API.
- **Example**: `00590000000I1SNIA0`

### VERSION_ID

- **Type**: Id
- **Description**: The 15-character ID of the content version.

### VERSION_ID_DERIVED

- **Type**: Id
- **Description**: The 18-character case-insensitive ID of the content version.
