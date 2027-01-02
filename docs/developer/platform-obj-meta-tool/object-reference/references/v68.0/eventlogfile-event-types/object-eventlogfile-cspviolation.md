---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a395c3e4139391c803a32dcad0d33a4087562c04b5225106b5a9deaf799aeae
title: CSP Violation Event Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/eventlogfile-event-types/object-eventlogfile-cspviolation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-cspviolation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1bd6a9bcdbe567c40f527b14c18f0ec4736d2532be7b8f2e2b32d4961a37cc27
products:
  - Salesforce Platform
---

# CSP Violation Event Type

CSP violation events capture details about blocked resource requests from Lightning Experience pages based on your content security policy (CSP). The CSP Violation event type is available in the EventLogFile object in API version 63.0 and later.

This event is free for all customers with a 24-hour data retention period. The CSP violation event is available in the API but not in the Event Monitoring Analytics app.

For details about event monitoring, see the [Trailhead Event Monitoring module](https://trailhead.salesforce.com/en/modules/event_monitoring/units/event_monitoring_intro) or the [REST API Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

**note:** To help preserve performance, Salesforce uses throttling, a technique that limits the number of generated CSP violation events when the volume is exceptionally high. Therefore, if your org generates a high volume of CSP violations over a short period of time, some of those violations can fail to generate a CSP violation event.

## Fields

### BLOCKED_URI

- **Type**: String
- **Description**: The full string of the blocked resource. If the call to the blocked resource used a URL, `BLOCKED_URI` is the full URL. Or, for violations with a `DIRECTIVE` of `script-src` directives, `inline` or `eval`.
- **Examples**:

  - `https://www.example.com/images/picture.png`
  - `file://host1:0002/media/video.mp4`
  - `inline`

### BLOCKED_URI_DOMAIN

- **Type**: String
- **Description**: If `BLOCKED_URI` is a URL, the domain for that URL. To allow resources to be loaded from the `BLOCKED_URI`, `BLOCKED_URI_DOMAIN` is the `endpointUrl` value to add or update in the [CspTrustedSite](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-csptrustedsite.md) Metadata API.
- **Example**: `www.example.com`

### COLUMN_NUMBER

- **Type**: Number
- **Description**: The column number in the document or worker script at which the violation occurred. This value is relevant only when `DIRECTIVE` is `script-src`. For those violations, use this value with `LINE_NUMBER` to identify the location of the violation.
- **Example**: `27`

### CONTEXT

- **Type**: String
- **Description**: The content security policy (CSP) context for the request. The CSP context controls which pages can load content from a [CspTrustedSite](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-csptrustedsite.md). CSP violation events capture details about blocked resource requests from only Lightning Experience pages, this value is always `Lightning`.

### DIRECTIVE

- **Type**: String
- **Description**: The CSP directive that blocked the resource request.
- **Possible values**:

  - `font-src`
  - `frame-src`
  - `img-src`
  - `media-src`
  - `style-src`
  - `script-src`

  For information on these directives and a full list of all CSP directives, see [MDN Web Docs: Content-Security-Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy).

### DISPOSITION

- **Type**: String
- **Description**: The CSP violation handling instruction for the user agent at the time of the violation.
- **Possible values**:

  - `enforce` - Enforce the policy violation. For violations with this `DISPOSITION`, the resource request was blocked.
  - `report` - Report the policy violation. For violations with this `DISPOSITION`, the resource request wasn’t blocked, but the violation was reported.

### EVENT_TYPE

- **Type**: String
- **Description**: The type of event. The value is always `CspViolation`.

### LINE_NUMBER

- **Type**: Number
- **Description**: The line number in the document or worker script at which the violation occurred. This value is relevant only when `DIRECTIVE` is `script-src`. For those violations, use this value with `COLUMN_NUMBER` to identify the location of the violation.
- **Example**: `12`

### REQUEST_ID

- **Type**: String
- **Description**: The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same `REQUEST_ID`.
- **Example**: `0000000062_0000x8Lz-`

### RESOURCE_SAMPLE

- **Type**: String
- **Description**: A sample of the resource that caused the violation, usually the first 40 characters, or the empty string.
- **Example**:

  ```
  var lastRow = 4;greyLink('fRemoveRowLink

  var SFDCSessionVars={\"server\":\"https:\\/\\

  LoginHint.getSavedIdentities(false);

  LoginHint.saveHintEdit();

  function handleLogin(){document.login.un…
  ```

### SOURCE

- **Type**: String
- **Description**: The page where this CSP violation originated. For example, if your CSP policy prevented an image from loading on a Visualforce page, `SOURCE` contains the URL of that page.
- **Example**: `https://MyDomainName.my.salesforce.com/apex/HelloWorld`

### SOURCE_FILE

- **Type**: String
- **Description**: The URL of the script in which the violation occurred. If the violation didn’t occur in a script, `SOURCE_FILE` is null.
- **Example**: `https://www.example.com/script_xyz.js`

### TIMESTAMP

- **Type**: DateTime
- **Description**: The access time of Salesforce services in GMT.
- **Example**: `20220715233322.670`

### TIMESTAMP_DERIVED

- **Type**: DateTime
- **Description**: The access time of Salesforce services in ISO8601-compatible format (`YYYY-MM-DDTHH:MM:SS.sssZ`). The time zone is always GMT.
- **Example**: `2022-07-27T11:32:59.555Z.`

## Usage

Only one CSP violation event log file is available at a time. When the daily incremental event log file is generated during the daily background process, the new file replaces the existing file.

If the event log file doesn’t exist, either the log generation process hasn’t run yet or there’s no violation data to report for that 24-hour window. The event log file is generated only when at least one violation occurred for the day.

To collect CSP violation logs for multiple days, schedule a daily query of the CSP Violation event type via REST API. For example, you can configure a cron job in Unix or a scheduled task on Windows to run the query.
