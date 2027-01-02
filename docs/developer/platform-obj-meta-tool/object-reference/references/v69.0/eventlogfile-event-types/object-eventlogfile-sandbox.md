---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7b06ad6bd67f85c4f9a80f56fe17d44ae1fb773cf66dfdf262bd9cbae30962d
title: Sandbox Event Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/eventlogfile-event-types/object-eventlogfile-sandbox.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-sandbox.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8eae1777f92a30e29fdfbf48b2982e67590ca6c34c0b535ba4ea72a439afad7
products:
  - Salesforce Platform
---

# Sandbox Event Type

Sandbox events contain details about sandbox copies.

For details about event monitoring, see the [Trailhead Event Monitoring module](https://trailhead.salesforce.com/en/modules/event_monitoring/units/event_monitoring_intro) or [REST API Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

## Fields

### CURRENT_SANDBOX_ORG_ID

- **Type**: Id
- **Description**: The 15-character ID of the current sandbox organization.

### EVENT_TYPE

- **Type**: String
- **Description**: The type of event. The value is always `Sandbox`.

### ORGANIZATION_ID

- **Type**: Id
- **Description**: The 15-character ID of the organization.
- **Example**: `00D000000000123`

### PENDING_SANDBOX_ORG_ID

- **Type**: Id
- **Description**: The 15-character ID of the target sandbox org.

### REQUEST_ID

- **Type**: String
- **Description**: The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same `REQUEST_ID`.
- **Example**: `3nWgxWbDKWWDIk0FKfF5DV`

### SANDBOX_ID

- **Type**: Id
- **Description**: The 15-character ID of the sandbox organization.

### STATUS

- **Type**: String
- **Description**: The status of the sandbox copy.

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
