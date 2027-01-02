---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca634cb5573b2358486b13deda2e29f114f187d68642894bf83aa0d7208af214
title: Content Distribution Event Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/eventlogfile-event-types/object-eventlogfile-contentdistribution.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-contentdistribution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c359a0194637c3db1759912997e1bd94b04f44686604bab73d7428d60cf28ade
products:
  - Salesforce Platform
---

# Content Distribution Event Type

Content Distribution events contain information about content distributions and deliveries to users.

For details about event monitoring, see the [Trailhead Event Monitoring module](https://trailhead.salesforce.com/en/modules/event_monitoring/units/event_monitoring_intro) or [REST API Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

## Fields

### ACTION

- **Type**: String
- **Description**: The action that’s used when a delivery is viewed.
- **Possible values**:

  - `VIEW`
  - `INSERT`
  - `UPDATE`

### DELIVERY_ID

- **Type**: Id
- **Description**: The 15-character ID of the content delivery.

### DELIVERY_LOCATION

- **Type**: String
- **Description**: The location of the delivery.

### EVENT_TYPE

- **Type**: String
- **Description**: The type of event. The value is always `ContentDistribution`.

### ORGANIZATION_ID

- **Type**: Id
- **Description**: The 15-character ID of the organization.
- **Example**: `00D000000000123`

### RELATED_ENTITY_ID

- **Type**: Id
- **Description**: The 15-character ID of the record that’s associated with the delivery distribution.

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

### VERSION_ID

- **Type**: Id
- **Description**: The 15-character ID of the content version.
