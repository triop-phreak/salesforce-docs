---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d03279680da54179637d189f7d6d02d33c9a8ec6b916530ccedf97515e6c8b5
title: CspViolationEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-cspviolationeventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cspviolationeventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3bf1b69435af967878dc885bd97a2c6b70229256d845984efa7ae99d17e5177
products:
  - Salesforce Platform
---

# CspViolationEventLog

CSP violation events capture details about blocked resource requests from Lightning Experience pages based on your content security policy (CSP).

This event is free for all customers with a 24-hour data retention period. The CSP violation event is available in the API but not in the Event Monitoring Analytics app.

## Version

Introduced in API version 65.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, you must have the View Event Log Object Data user permission.

## Fields

### BlockedUri

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The full string of the blocked resource. If the call to the blocked resource used a URL, `BLOCKED_URI` is the full URL. Or,for violations with a `DIRECTIVE` of `script-src` directives, `inline` or `eval`.

### BlockedUriDomain

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** If `BLOCKED_URI` is a URL, the domain for that URL. To allow resources to be loaded from the `BLOCKED_URI`, `BLOCKED_URI_DOMAIN` is the `endpointUrl` value to add or update in the [CspTrustedSite](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-csptrustedsite.md) Metadata API.

### ColumnNumber

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The column number in the document or worker script at which the violation occurred. This value is relevant only when `DIRECTIVE` is `script-src`.

For those violations, use this value with `LINE_NUMBER` to identify the location of the violation.

### Context

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The content security policy (CSP) context for the request. The CSP context controls which pages can load content from a [CspTrustedSite](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-csptrustedsite.md).

CSP violation events capture details about blocked resource requests from only Lightning Experience pages, this value is always `Lightning`.

### Directive

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The CSP directive that blocked the resource request.

### Disposition

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The CSP violation handling instruction for the user agent at the time of the violation.

### LineNumber

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The line number in the document or worker script at which the violation occurred. This value is relevant only when `DIRECTIVE` is `script-src`. For those violations, use this value with `COLUMN_NUMBER` to identify the location of the violation.

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same REQUEST_ID.

### ResourceSample

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A sample of the resource that caused the violation, usually the first 40 characters, or the empty string.

### Source

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The page where this CSP violation originated. For example, if your CSP policy prevented an image from loading on a Visualforce page, `SOURCE` contains the URL of that page.

### SourceFile

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The URL of the script in which the violation occurred. If the violation didn’t occur in a script, `SOURCE_FILE` is null.

### Timestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The access time of Salesforce services in GMT.

### UniqueIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A string identifier for the CSP violation.

## Usage

Only one CSP violation event log file is available at a time. When the daily incremental event log file is generated during the daily background process, the new file replaces the existing file.

If the event log file doesn’t exist, either the log generation process hasn’t run yet or there’s no violation data to report for that 24-hour window. The event log file is generated only when at least one violation occurred for the day.

To collect CSP violation logs for multiple days, schedule a daily query of the CSP Violation event type via REST API. For example, you can configure a cron job in Unix or a scheduled task in Windows to run the query.

