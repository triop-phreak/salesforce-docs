---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0066fae7b460d9204a906409a289737254c5948dc776899149e3a7f60f049d1
title: Blocked Redirect Event Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/eventlogfile-event-types/object-eventlogfile-blockedredirect.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-blockedredirect.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b726498002a399261d1a2dfbd3b81d5df94da692c07533fc4c42568536bb0eca
products:
  - Salesforce Platform
---

# Blocked Redirect Event Type

Blocked redirect events capture information about blocked redirections from Salesforce to untrusted and malformed URLs. The Blocked Redirect event type is available in the EventLogFile object in API version 63.0 and later.

This event is free for all customers with a 24-hour data retention period. The blocked redirects event is available in the API but not in the Event Monitoring Analytics app.

For details about event monitoring, see the [Trailhead Event Monitoring module](https://trailhead.salesforce.com/en/modules/event_monitoring/units/event_monitoring_intro) or the [REST API Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

Blocked redirect events capture these redirections when the target URL isn’t a [RedirectWhitelistUrl](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-redirectwhitelisturl.md) or when the target URL fails a syntax check.

- An anchor link within a page or component that includes a redirection. For example, `<a href="https://developer.salesforce.com/?startURL=targetUrl">linkText</a>` includes a redirection via the `startURL` parameter.
- A parameter within a page that redirects the user. For example, this form action redirects the user through the `saveURL` parameter: `<form action="/xyz?saveURL=targetURL">`.

Within pages and components, a direct anchor link to an external URL is always allowed, even if the target URL isn’t a [RedirectWhitelistUrl](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-redirectwhitelisturl.md). For those direct anchor links, if the target URL fails a syntax check, the user receives an error, but the redirection isn’t captured as a blocked redirect event. An example of a direct anchor link is `<a href="https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/targetUrl">linkText</a>`.

For hyperlinks within URL and Long Text Area fields, blocked redirections to untrusted URLs are captured as blocked redirect events only when the user who clicked the hyperlink accessed Salesforce via Salesforce Classic. If those users see a warning message and can proceed to the untrusted URL, that event isn’t captured as a blocked redirect event.

**note:** To help preserve performance, Salesforce uses throttling, a technique that limits the number of generated blocked redirect events when the volume is exceptionally high. Therefore, if your org generates a high volume of blocked redirections over a short period of time, some of those redirections can fail to generate a blocked redirect event.

## Fields

### BLOCKED_URI

- **Type**: String
- **Description**: The full string of the target for the redirection.
- **Example**: `https://www.example.com/shop.htm`

### BLOCKED_URI_DOMAIN

- **Type**: String
- **Description**: If `BLOCKED_URI` is a URL, the domain for that URL. To allow future redirections to the `BLOCKED_URI`, `BLOCKED_URI_DOMAIN` is the value to add to [RedirectWhitelistUrl](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-redirectwhitelisturl.md).
- **Example**: `www.example.com`

### EVENT_TYPE

- **Type**: String
- **Description**: The type of event. The value is always `BlockedRedirect`.

### MALFORMED_URL

- **Type**: Boolean
- **Description**: Indicates whether this redirection was blocked because the target URL failed a syntax check (`1`) or not (`0`).
- **Examples**:

  - `https://www.example.com/$t61'3`
  - `https://malformed^url.example.com`

### ORIGIN

- **Type**: String
- **Description**: The origin that caused the request to the `BLOCKED_URI`. For example, if a form on an Experience Cloud Visualforce site page redirects a user to an untrusted URL via the `saveURL` parameter, `ORIGIN` contains the base URL of that site.

### REFERRER

- **Type**: String
- **Description**: The absolute or partial address from which the request to the `BLOCKED_URI` came. The `Referrer-Policy` HTTP Header of the request determines how much of the URL is shared.

### REMOTE_ADDRESS

- **Type**: String
- **Description**: Remote IP address of the client making the request.

### REQUEST_ID

- **Type**: String
- **Description**: The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same `REQUEST_ID`.
- **Example**: `0000000062_0000x8Lz-`

### TIMESTAMP

- **Type**: DateTime
- **Description**: The access time of Salesforce services in GMT.
- **Example**: `20220715233322.670`

### TIMESTAMP_DERIVED

- **Type**: DateTime
- **Description**: The access time of Salesforce services in ISO8601-compatible format (`YYYY-MM-DDTHH:MM:SS.sssZ`). The time zone is always GMT.
- **Example**: `2022-07-27T11:32:59.555Z`

## Usage

Only one blocked redirect log file is available at a time. When the daily incremental event log file is generated during the daily background process, the new file replaces the existing file.

If the log file doesn’t exist, either the log generation process hasn’t run yet or there’s no redirection data to report for that 24-hour window. The log file is generated only when at least one redirection occurred for the day.

To collect blocked redirect logs for multiple days, schedule a daily query of the Blocked Redirect event type via REST API. For example, you can configure a cron job in Unix or a scheduled task on Windows to run the query.
