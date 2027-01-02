---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d8c7c1a35b12b2fe179c3f067393ccd78e317e876f135f93b5db3e150e82b20
title: SearchClickEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-searchclickeventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-searchclickeventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d81798c8d81968b6bea9adbad538d27c7f9c776b52e24ae14b7adcdba0261f3
products:
  - Salesforce Platform
---
# SearchClickEventLog

Search Click Event Log contains details about the user’s interaction with the search results.

**note:** This object stores event data that's queryable from platform APIs. For event data stored in event log files, see [EventLogFile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-eventlogfile.md).

## Version

Introduced in API version 61.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, you must have the View Event Log Object Data user permission.

## Fields

### ClickedRecordIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the result the user clicked in the search results page.

### QueryIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique ID of the search query.

### Rank

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Ranking of the result clicked in the search results page.

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same` RequestIdentifier.` For example: 3nWgxWbDKWWDIk0FKfF5DV.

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

