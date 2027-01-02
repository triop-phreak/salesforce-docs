---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c9af0a460cda2ab7ff926f562d25d1149f56d4f359cccd7048cf2d05de79b0d
title: External OData Callout Event Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/eventlogfile-event-types/object-eventlogfile-externalodatacallout.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-externalodatacallout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c700b706a32ba756a76662153a5676cdc8b23607ed437ac05dfb0f3994b81e19
products:
  - Salesforce Platform
---

# External OData Callout Event Type

External OData Callout events represent external data callouts via the OData 2.0 and OData 4.0 adapters for Salesforce Connect. This event type is available in the [EventLogFile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-eventlogfile.md) object in API version 40.0 and later.

For details about event monitoring, see the [Trailhead Event Monitoring module](https://trailhead.salesforce.com/en/modules/event_monitoring/units/event_monitoring_intro) or [REST API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

## Fields

### ACTION

- **Type**: String
- **Description**: Action performed by the callout.
- **Possible values**:

  - `query`
  - `upsert`
  - `delete`

### BYTES

- **Type**: Number
- **Description**: Size of the result set in bytes.

### ENTITY

- **Type**: String
- **Description**: Name of the external object being accessed.
- **Example**: Order

### EVENT_TYPE

- **Type**: String
- **Description**: Type of event. Value is always `ExternalODataCallout`.

### EXECUTE_MS

- **Type**: Number
- **Description**: How long it took (in milliseconds) for Salesforce to prepare and execute the query. Available in API version 42.0 and later.
- **Example**: `21`

### EXPAND

- **Type**: String
- **Description**: Reserved for future use.

### FETCH_MS

- **Type**: Number
- **Description**: How long it took (in milliseconds) to retrieve the query results from the external system. Available in API version 42.0 and later.
- **Example**: `127`

### FILTER

- **Type**: Text
- **Description**: Field expressions to filter which rows to return. Corresponds to `WHERE` in SOQL queries and `$filter` in OData queries.
- **Example**: `CustomerID eq 12345`

### LIBRARY

- **Type**: String
- **Description**: Reserved for future use.

### LIMIT

- **Type**: Number
- **Description**: Maximum number of rows to return for a query. Corresponds to `LIMIT` in SOQL queries and `$top` in OData queries.
- **Example**: `200`

### MESSAGE

- **Type**: String
- **Description**: Error or warning message associated with the failed call.
- **Example**: The OData query result was too large, so the external data didn’t load.

### NEXT_LINK

- **Type**: String
- **Description**: OData next link that the callout used to request a subsequent page of rows. A next link is provided in a previous response from the OData producer when the response includes only part of the result set. Available in API version 42.0 and later. However, this field isn’t supported for the OData 2.0 adapter on orgs created before Spring ’18.
- **Example**: `http://services.example.org/Warehouse.svc/Orders?$count=true&​$select=CustomerID,OrderID,RequiredDate,ShippedDate&$top=301&​$skiptoken=10447`

### OFFSET

- **Type**: Number
- **Description**: Number of rows to skip when paging through a result set. Corresponds to `OFFSET` in SOQL queries and `$skip` in OData queries.
- **Example**: `10`

### ORDERBY

- **Type**: String
- **Description**: Field or column to use for sorting query results, and whether to sort the results in ascending (default) or descending order. Corresponds to `ORDER BY` in SOQL queries and `$orderby` in OData queries.
- **Examples**:

  - ShipName
  - ShipName desc

### ORGANIZATION_ID

- **Type**: Id
- **Description**: 15-character ID of the organization.
- **Example**: `00D000000000123`

### PARENT_CALLOUT

- **Type**: String
- **Description**: If the callout requested a subsequent page of rows, this field identifies the initial callout whose request resulted in the multipage result set. Available in API version 42.0 and later. However, this field isn’t supported for the OData 2.0 adapter on orgs created before Spring ’18.
- **Example**: `4EoZtuBzzRIXSk-ysRdf1F-1`

### PROVIDER_TYPE

- **Type**: String
- **Description**: Whether the OData 2.0 or OData 4.0 adapter made the callout.
- **Possible values**:

  - OData—OData 2.0 adapter
  - OData4—OData 4.0 adapter

### RATE_LIMIT_USAGE_PERCENT

- **Type**: Number
- **Description**: Consumed percentage of the org’s limit of OData callouts per hour.
- **Example**: 2.5—2.5% of the hourly callout limit has been consumed

### REQUEST_ID

- **Type**: String
- **Description**: Unique ID of a transaction. A transaction can contain one or more events. All events in a transaction have the same REQUEST_ID.
- **Example**: `4A13-HSKv3CKs-0FKfceaV`

### REQUESTS

- **Type**: Number
- **Description**: Reserved for future use.

### ROWS

- **Type**: Number
- **Description**: Total number of records in the result set. Available in API version 42.0 and later.
- **Example**: 830

### ROWS_FETCHED

- **Type**: Number
- **Description**: Number of records fetched by the callout. The records fetched by a callout can be a subset of a large result set. Available in API version 42.0 and later. However, this field isn’t supported for the OData 2.0 adapter on orgs created before Spring ’18.
- **Example**: `200`

### SEARCH

- **Type**: String
- **Description**: Search query string. Corresponds to condition expressions in SOSL.
- **Example**:

  ```
  contains(CustomerID,'10248') eq true or contains(ShipName,'10248') eq true
  ```

### SELECT

- **Type**: String
- **Description**: Comma-separated list of fields being queried. Corresponds to `SELECT` in SOQL queries and `$select` in OData queries.
- **Example**: `CustomerID,OrderDate,OrderID,ShipCity,ShipCountry`

### STATUS

- **Type**: Boolean
- **Description**: Whether the query was successful.
- **Possible values**:

  - `1` - Success
  - `0` - Failed

### THROUGHPUT

- **Type**: Number
- **Description**: Number of records retrieved in one second. Available in API version 42.0 and later. However, this field isn’t supported for the OData 2.0 adapter on orgs created before Spring ’18.
- **Example**: `3025.67`

### TIMESTAMP

- **Type**: String
- **Description**: The access time of Salesforce services in GMT.
- **Example**: `20130715233322.670`

### TIMESTAMP_DERIVED

- **Type**: DateTime
- **Description**: The access time of Salesforce services in ISO8601-compatible format (`YYYY-MM-DDTHH:MM:SS.sssZ`). The timezone is GMT.
- **Example**: `2015-07-27T11:32:59.555Z`

### TOTAL_MS

- **Type**: Number
- **Description**: How long it took (in milliseconds) to prepare and execute the query and to retrieve the query results.

### USER_ID

- **Type**: Id
- **Description**: 15-character ID of the user accessing the external system.
- **Example**: `00530000009M943`
