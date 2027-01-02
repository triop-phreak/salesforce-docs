---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1913f011a5fbf3e40c0109c82761b0d4ed6d5a4da3ce8f9f86b27c44c4652da6
title: Search Event Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/eventlogfile-event-types/object-eventlogfile-search.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-search.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8657439946e4317c51ac8ef52a83e33af5ab35f684edd3bbe55f340a09d7354
products:
  - Salesforce Platform
---

# Search Event Type

Search events contain details about the user’s search query. All searches within the app, including Experience Cloud sites, are included. However, unauthenticated users won’t have a unique Salesforce user ID.

For details about event monitoring, see the [Trailhead Event Monitoring module](https://trailhead.salesforce.com/en/modules/event_monitoring/units/event_monitoring_intro) or [REST API Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

## Fields

### EVENT_TYPE

- **Type**: String
- **Description**: The type of event. The value is always `Search`.

### NUM_RESULTS

- **Type**: Number
- **Description**: Number of results returned by the search query.
- **Examples**: `0`, `25`, `1000`

### ORGANIZATION_ID

- **Type**: Id
- **Description**: The 15-character ID of the organization.
- **Example**: `00D000000000123`

### PREFIXES_SEARCHED

- **Type**: String
- **Description**: Space-separated list of key prefixes that were searched.
- **Example**: `001 006 ka0`

### QUERY_ID

- **Type**: String
- **Description**: Unique ID of the search query.
- **Example**: `-2vx8relit08r`

### REQUEST_ID

- **Type**: String
- **Description**: The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same `REQUEST_ID`.
- **Example**: `3nWgxWbDKWWDIk0FKfF5DV`

### SEARCH_QUERY

- **Type**: String
- **Description**: The first 100 characters of the search query.
- **Example**: `Salesforce`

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
- **Description**: The 15-character case-insensitive ID of the user who’s using Salesforce services through the UI or the API.
- **Example**: `00590000000I1SNIA0`
