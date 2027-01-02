---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9f7fd457d2d1451f210dcdcbcba0355fe80e82cbe8ed6e409d33f9b1343dbee
title: CORS Violation Record Event Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/eventlogfile-event-types/object-eventlogfile-cors-violation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-cors-violation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58511214f3efb265034392e49a9738400c87898a9d3d026ed4508651ba73a471
products:
  - Salesforce Platform
---

# CORS Violation Record Event Type

CORS Violation Record events capture information about Cross-Origin Resource Sharing (CORS) violations. Cross-origin requests to Lightning apps are blocked unless the request comes from a URL listed in your CORS allowlist.

For details about event monitoring, see the [Trailhead Event Monitoring module](https://trailhead.salesforce.com/en/modules/event_monitoring/units/event_monitoring_intro) or [REST API Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

## Fields

### EVENT_TYPE

- **Type**: String
- **Description**: The type of event. The value is always `CorsViolation`.

### HOST

- **Type**: String
- **Description**: The URL of the requested Salesforce resource. If JavaScript code at `https://www.example.com` requests a resource from `https://www.salesforce.com`, the origin is `https://www.example.com` and the host is `https://www.salesforce.com`.

### ORGANIZATION_ID

- **Type**: Id
- **Description**: The 15-character ID of the organization.
- **Example**: `00D000000000123`

### ORIGIN

- **Type**: String
- **Description**: The URL of the site making the cross-origin request to Salesforce. If JavaScript code at `https://www.example.com` requests a resource from `https://www.salesforce.com`, the origin is `https://www.example.com` and the host is `https://www.salesforce.com`.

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
