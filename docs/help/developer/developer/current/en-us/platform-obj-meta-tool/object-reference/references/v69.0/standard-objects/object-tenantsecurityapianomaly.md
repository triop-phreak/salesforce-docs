---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7691dad3c1c6761d22da0025843a4a7db5453adeabf3d7d78a3347bdd6cc1a75
title: TenantSecurityApiAnomaly
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-tenantsecurityapianomaly.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecurityapianomaly.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c4ac5f7ebbe8c980726b13621f3bf8753e552cf32574113bca28054de304b58
products:
  - Salesforce Platform
---
# TenantSecurityApiAnomaly

Stores detected anomalies in how users typically make API calls. Fore more information, see [Threat Detection](https://help.salesforce.com/s/articleView?language=en_US&type=5&id=sf.real_time_em_threat_detection.htm). This object is available to Security Center subscribers in API version 53.0 and later.

**note:** Threat Detection is available only for Event Monitoring subscribers.

## Version

Introduced in API version 52.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is read-only.

## Fields

### DetailIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The ID of the individual detail record. This field is unique within your org.

### EventDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The time when the anomaly was reported. For example, 2020-01-20T19:12:26.965Z. The most granular setting is milliseconds.

### EventIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The unique ID of the event, which is shared with the corresponding storage object.

### EventName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The name of the event, which is Api Anomaly.

### MetricIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the type of metric that was counted.

### MetricsType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of data collected.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the metric for the data collected.

### Operation

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The API call that generated the event. For example, Query.

### QueriedEntities

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The type of entities associated with the event.

### RequestIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events.

### RowsProcessed

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Total row count for the current operation.

### Score

- **Type:** double
- **Properties:** Create, Filter, idLookup, Nillable, Sort, Update
- **Description:** A number from 0 through 100 that represents the anomaly score for the API execution or export tracked by this event. The anomaly score shows how the current API activity differs from the user’s typical activity. A low score indicates that the user’s current API activity is similar to the usual activity, and a high score indicates that it’s different.

### SecurityEventData

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The set of features about the API activity that triggered this anomaly event.

For example, a user typically downloads 10 accounts at a time but then deviates from that pattern and downloads 1,000 accounts. This event is triggered, and the contributing features are captured in this field. Potential features include row count, column count, average row size, day of week, and the browser’s user agent used for the report activity. The data captured also shows how much as a percentage that the feature contributed to triggering this anomaly event. The data is in JSON format.

### Summary

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** A text summary of the API anomaly that caused this event.

### Tenant

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The ID of the tenant that was targeted in the event.

### TenantName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The name of the tenant that was targeted in the event.

### Uri

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The URI of the page that’s receiving the request. For example: `/home/home.jsp`.

### UserAgent

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** UserAgent used in the HTTP request, post-processed by the server.

### UserIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The origin user’s unique ID.

### Username

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The origin username in the format of user@company.com at the time that the event was created.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [TenantSecurityApiAnomalyChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [TenantSecurityApiAnomalyFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [TenantSecurityApiAnomalyHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [TenantSecurityApiAnomalyOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [TenantSecurityApiAnomalyShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

