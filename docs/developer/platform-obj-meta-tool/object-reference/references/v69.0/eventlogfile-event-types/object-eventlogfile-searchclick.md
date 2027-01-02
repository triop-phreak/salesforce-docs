---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0389f2edd9e4ebbf3c2dcce83e9220887c6a84266b20b700c9562ad24f7cf4f7
title: Search Click Event Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/eventlogfile-event-types/object-eventlogfile-searchclick.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-searchclick.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05d3bed6f5063b8f88e003f5e7e67cf5c134bb4d1b67184ea188e3157a4e78de
products:
  - Salesforce Platform
---

# Search Click Event Type

Search Click events contain details about the user’s interaction with the search results in the search results page. Interactions with search results in the instant result dialog are not recorded by this event. All searches within the app, including Experience Cloud sites, are included. However, unauthenticated users won’t have a unique Salesforce user ID.

For details about event monitoring, see the [Trailhead Event Monitoring module](https://trailhead.salesforce.com/en/modules/event_monitoring/units/event_monitoring_intro) or [REST API Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

## Fields

### CLICKED_RECORD_ID

- **Type**: String
- **Description**: The 15-character ID of the result the user clicked in the search results page.
- **Example**: `a07B00000031pRV`

### EVENT_TYPE

- **Type**: String
- **Description**: The type of event. The value is always `SearchClick`.

### ORGANIZATION_ID

- **Type**: Id
- **Description**: The 15-character ID of the organization.
- **Example**: `00D000000000123`

### QUERY_ID

- **Type**: String
- **Description**: Unique ID of the search query.
- **Example**: `-2vx8relit08r`

### RANK

- **Type**: Number
- **Description**: Ranking of the result clicked in the search results page.
- **Example**: `2`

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
- **Description**: The 18-character case-insensitive ID of the user who’s using Salesforce services through the UI or the API.
- **Example**: `00590000000I1SNIA0`
