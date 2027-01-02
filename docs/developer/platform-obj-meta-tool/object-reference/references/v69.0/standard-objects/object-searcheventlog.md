---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 275baa0055a0e49d20f7b54916d35ddfbd2a0e3594bb1eb0c566c3ee80e555cb
title: SearchEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-searcheventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-searcheventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de9fb0736bb620d75f1d5e8528aa6c5e44a78972433086f3cd9202ca74ecb461
products:
  - Salesforce Platform
---
# SearchEventLog

Search Event Log provides details about the user’s search query.

**note:** This object stores event data that's queryable from platform APIs. For event data stored in event log files, see [EventLogFile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-eventlogfile.md).

## Version

Introduced in API version 61.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, you must have the View Event Log Object Data user permission.

## Fields

### PrefixesSearched

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A space-delineated list of key prefixes that are searched.

### QueryIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique ID of the search query.

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same` RequestIdentifier.` For example: 3nWgxWbDKWWDIk0FKfF5DV.

### ResultCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Number of results returned by the search query.

### SearchQuery

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The first 100 characters of the search query.

### Timestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The access time of Salesforce services in GMT. For example, `2020-01-20T19:12:26.965Z`. Milliseconds are the most granular setting.

### UserIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the user who’s using Salesforce services through the UI or the API. For example: `00530000009M943`.

## Usage

All searches within the app, including Experience Cloud sites, are included. However, unauthenticated guest users don’t have a unique Salesforce user ID.

