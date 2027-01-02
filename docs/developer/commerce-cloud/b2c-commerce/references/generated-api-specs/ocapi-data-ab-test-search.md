---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f06458d3a206eb0c9c79bff40d2b5c5b121f68917e376b807736f128933c5189
title: Data A/B Test Search (deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/references/generated-api-specs/ocapi-data-ab-test-search.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/ocapi-data-ab-test-search
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf1c133865a188d13c87b9902203ece95b418eb609ed008609a264e7e6a5a61d
products:
  - B2C Commerce
---
Data A/B Test Search (deprecated)

# Data A/B Test Search (deprecated)

Data API endpoints enable developers to build applications for merchants: Create, update, delete business objects, like products, customers, pricing and promotions or assignments. They typically provide read and write access and are designed for moderate usage.

**Version:** 25.6

## Servers

*   `https://{host}/s/-/dw/data/v25_6`

Protocols: https.

## Security

*   `oauth2_application` (oauth2) Authentication flow with client ID and password with account manager.
    *   OAuth flow application (tokenUrl: https://account.demandware.com:443/dwsso/oauth2/access\_token)
    *   Scope x-info: Scopes are NOT supported. This is just a dummy, because the 'scopes' field is required.
*   `client_id` (apiKey) Add client ID for application identification. Alternative as 'client\_id' query parameter.
    *   API key in header: x-dw-client-id

## Operations

### POST A/B Test Search

`POST /sites/{site_id}/ab_test_search`

Operation ID: `A/B Test Search`. Tags: sites. Security: oauth2\_application.

Searches for A/B Tests.

The query attribute specifies a complex query that can be used to narrow down the search. This is the list of searchable attributes:

*   id - String
    
*   description - String
    
*   enabled - Boolean
    
*   paused - Boolean
    
*   key\_metric\_id - String
    
*   email\_addresses - String
    
*   tags- String
    
*   expiration\_type - String enum\[session, never\]
    
*   start\_date - DateTime
    
*   end\_date - DateTime
    

These fields can only be used in Queries as conjunctions (using AND). If the field is used in a disjunction (OR) an exception will be thrown.

The output of the query can also be sorted. These are the list of sortable attributes:

*   id - String
    
*   description - String
    
*   enabled - Boolean
    
*   paused - Boolean
    
*   key\_metric\_id - String
    

This endpoint may return the following faults:

*   404 - SiteNotFoundException - Indicates that site specified with the given id is unknown.

#### Parameters

*   `site_id` (path, string, required) ID of the site that the A/B tests are contained within.  
    Minimum length: 1. Maximum length: 256.

#### Request body (required)

Media type: `application/json, text/xml`. Schema: `search_request`.

#### Responses

*   **404** `SiteNotFoundException` - Indicates that site specified with the given id is unknown.
    
    Media type: `application/json, text/xml`. Schema: `fault`.
    
*   **default**
    
    Media type: `application/json, text/xml`. Schema: `ab_test_search_result`.
    

## Schemas

### search\_request

Document representing a search request for retrieving items within the Data API. The query is a potentially complex set of expressions. The fields that each query supports are defined within the search resource.

*   `count` (_integer (int32)_) The number of returned documents  
    Minimum: 1. Maximum: 200.
*   `db_start_record_` (_integer (int32)_) The zero-based index of the record that we want to start with, used to optimize special handling  
    Minimum: 0.
*   `expand` (_array of string_) List of expansions to be applied to each search results. Expands are optional
*   `query` (_query_, required) The query to apply
*   `select` (_string_) The field to be selected.
*   `sorts` (_array of sort_) The list of sort clauses configured for the search request. Sort clauses are optional.
*   `start` (_integer (int32)_) The zero-based index of the first search hit to include in the result.  
    Minimum: 0.

### fault

Document representing a fault message that is returned whenever the HTTP status code is greater than or equal to 400 (which indicates an error).

*   `arguments` (_object_)
    
    A map that provides fault arguments.
    
    Data can be used to provide error messages on the client side.
    
    Additional properties: `object`.
    
*   `cause` (_cause_)
*   `display_message_pattern` (_string_) The localized display message pattern, if the request parameter display\_locale was given
*   `message` (_string_) The message text of the java exception.
*   `stack_trace` (_string_)
*   `type` (_string_) The name of the java exception.

### ab\_test\_search\_result

Request document containing a search response for A/B test

*   `count` (_integer (int32)_) The number of returned documents.
*   `data` (_array of object_)
*   `db_start_record_` (_integer (int32)_)  
    Minimum: 0.
*   `expand` (_array of string_)
*   `hits` (_array of ab\_test_) The search hits returned as an ordered list
*   `next` (_result\_page_) The URL of the next result page.
*   `previous` (_result\_page_) The URL of the previous result page.
*   `query` (_query_)
*   `select` (_string_) The fields that you want to select.
*   `sorts` (_array of sort_)
*   `start` (_integer (int32)_) The zero-based index of the first search hit to include in the result.  
    Minimum: 0.
*   `total` (_integer (int32)_) The total number of documents.

_Example_

```
{
  "count": 2,
  "hits": [
    {
      "customer_groups": [
        "abtest_customer_group"
      ],
      "description": "my abtest1 description",
      "email_addresses": [
        "abtest1@salesforce.com"
      ],
      "enabled": true,
      "end_date": "2015-07-31T23:09:08.000Z",
      "expiration_type": "session",
      "id": "my-abtest1",
      "key_metric_id": "abtest_key_metric_id",
      "link": "https://example.com/s/-/dw/data/{version}/sites/SiteGenesis/ab_tests/my-abtest1",
      "paused": true,
      "start_date": "2015-04-01T11:30:15.000Z",
      "tags": [
        "abtest_tag"
      ],
      "test_groups": [
        {
          "allocation": 20,
          "custom_experience": false,
          "id": "Control"
        },
        {
          "allocation": 40,
          "custom_experience": false,
          "description": "A description",
          "id": "Test Segment A"
        },
        {
          "allocation": 40,
          "custom_experience": false,
          "id": "Test Segment B"
        }
      ],
      "trigger": {
        "is_pipeline_based": false,
        "trigger_type": "immediately"
      }
    },
    {
      "customer_groups": [
        "abtest_customer_group"
      ],
      "description": "my abtest2 description",
      "email_addresses": [
        "abtest1@salesforce.com"
      ],
      "enabled": true,
      "end_date": "2015-07-31T23:09:08.000Z",
      "expiration_type": "session",
      "id": "my-abtest2",
      "key_metric_id": "abtest_key_metric_id",
      "link": "https://example.com/s/-/dw/data/{version}/sites/SiteGenesis/ab_tests/my-abtest2",
      "paused": true,
      "start_date": "2015-04-01T11:30:15.000Z",
      "tags": [
        "abtest_tag"
      ],
      "test_groups": [
        {
          "allocation": 20,
          "custom_experience": false,
          "id": "Control"
        },
        {
          "allocation": 80,
          "custom_experience": false,
          "id": "Test Segment B"
        }
      ],
      "trigger": {
        "is_pipeline_based": true,
        "pipeline_calls": [
          "My-Pipeline"
        ],
        "trigger_type": "pipeline_call"
      }
    },
    {
      "customer_groups": [
        "abtest_customer_group"
      ],
      "description": "my abtest3 description",
      "email_addresses": [
        "abtest1@salesforce.com"
      ],
      "enabled": true,
      "end_date": "2015-07-31T23:09:08.000Z",
      "expiration_type": "session",
      "id": "my-abtest3",
      "key_metric_id": "abtest_key_metric_id",
      "link": "https://example.com/s/-/dw/data/{version}/sites/SiteGenesis/ab_tests/my-abtest3",
      "paused": true,
      "start_date": "2015-04-01T11:30:15.000Z",
      "tags": [
        "abtest_tag"
      ],
      "test_groups": [
        {
          "allocation": 20,
          "custom_experience": false,
          "id": "Control"
        },
        {
          "allocation": 50,
          "custom_experience": false,
          "description": "A description",
          "id": "Test Segment A"
        },
        {
          "allocation": 30,
          "custom_experience": false,
          "id": "Test Segment B"
        }
      ],
      "trigger": {
        "is_pipeline_based": true,
        "pipeline_calls": [
          "Home-Show",
          "Default-Start"
        ],
        "trigger_type": "home_page_view"
      }
    },
    {
      "customer_groups": [
        "abtest_customer_group"
      ],
      "description": "my abtest4 description",
      "email_addresses": [
        "abtest1@salesforce.com"
      ],
      "enabled": true,
      "end_date": "2015-07-31T23:09:08.000Z",
      "expiration_type": "session",
      "id": "my-abtest4",
      "key_metric_id": "abtest_key_metric_id",
      "link": "https://example.com/s/-/dw/data/{version}/sites/SiteGenesis/ab_tests/my-abtest4",
      "paused": true,
      "start_date": "2015-04-01T11:30:15.000Z",
      "tags": [
        "abtest_tag"
      ],
      "test_groups": [
        {
          "allocation": 0,
          "custom_experience": false,
          "id": "Control"
        }
      ],
      "trigger": {
        "categories": [
          "root"
        ],
        "is_pipeline_based": true,
        "pipeline_calls": [
          "Search-Show?cgid=root"
        ],
        "trigger_type": "category_page_view"
      }
    }
  ],
  "query": {
    "text_query": {
      "fields": [
        "id",
        "description"
      ],
      "search_phrase": "my"
    }
  },
  "select": "**",
  "start": 0,
  "total": 4
}
```

### query

Document representing a query. A query contains a set of objects that define criteria used to select records. A query can contain one of the following:

*   match\_all\_query - returns all records.
    
*   term\_query - matches records where a field (or fields) exactly match some simple value (including null).
    
*   text\_query - matches records where a field (or fields) contain a search phrase.
    
*   boolean\_query - formulates a complex boolean expression using query objects as criteria.
    
*   filtered\_query - allows for filtering of records based on both a query and a filter.
    

Type: `any`.

### sort

Document representing a sort request.

*   `field` (_string_, required) The name of the field to sort on.
*   `sort_order` (_string_) The sort order to be applied when sorting. When omitted, the default sort order (ASC) is used.  
    Allowed values: `asc`, `desc`.

_Example_

```
{
  "field": "id",
  "sort_order": "asc"
}
```

### cause

*   `cause` (_cause_)
*   `message` (_string_)
*   `type` (_string_)

### ab\_test

The id of the A/B Test

*   `customer_groups` (_array of string_) The list of customer group ids assigned to the A/B Test. Defaults to 'Everyone' if not specified on create
*   `description` (_string_) The optional description of the A/B Test  
    Maximum length: 4000.
*   `email_addresses` (_array of string_) The optional list of email addresses to send A/B Test results
*   `enabled` (_boolean_) The flag representing the enabled state of the A/B Test. Defaults to false if not specified on create
*   `end_date` (_string (date-time)_) The date that the A/B Test ends. Defaults to two weeks from creation date if both start and end dates are not specified on create
*   `expiration_type` (_string_) The participant expiration type of the A/B Test. Defaults to 'never' if not specified on create  
    Allowed values: `session`, `never`.
*   `id` (_string_) The id of the A/B Test  
    Minimum length: 1. Maximum length: 40.
*   `key_metric_id` (_string_) The key metric that is most important to the A/B Test, among the metrics collected. Defaults to 'Revenue' if not specified from test participant activity  
    Maximum length: 256.
*   `link` (_string_) The URL to get the A/B test. This is a computed attribute and cannot be modified
*   `paused` (_boolean_) The flag representing the paused state of the A/B Test. Defaults to false if not specified on create
*   `segment_count` (_integer (int32)_) Segment count of A/B test. This is a computed attribute and cannot be modified
*   `start_date` (_string (date-time)_) The date that the A/B Test begins. Defaults to a week from creation date if both start and end dates are not specified on create
*   `status` (_string_) Status of A/B test. This is a computed attribute and cannot be modified  
    Allowed values: `ended`, `planned`, `running`.
*   `tags` (_array of string_) The optional list of tags to group similar A/B Tests so that they can be searched easily.
*   `test_groups` (_array of ab\_test\_group_) Test Groups created for an A/B Test. This is a read only attribute for now.
*   `test_segments` (_array of ab\_test\_segment_) Test Segments created for an A/B Test. This is a read only attribute for now
*   `trigger` (_ab\_test\_trigger_) The trigger that allows the test participant to be considered for an A/B Test

_Example_

```
{
  "customer_groups": [
    "abtest_customer_group"
  ],
  "description": "abtest description",
  "email_addresses": [
    "abtest1@salesforce.com"
  ],
  "enabled": true,
  "end_date": "2015-07-31T23:09:08.000Z",
  "expiration_type": "session",
  "id": "my-abtest",
  "key_metric_id": "abtest_key_metric_id",
  "link": "https://example.com/s/-/dw/data/{version}/sites/SiteGenesis/ab_tests/my-abtest",
  "paused": true,
  "start_date": "2015-04-01T11:30:15.000Z",
  "tags": [
    "abtest_tag"
  ],
  "test_groups": [
    {
      "allocation": 20,
      "custom_experience": false,
      "id": "Control"
    },
    {
      "allocation": 40,
      "custom_experience": false,
      "description": "A description",
      "id": "Test Segment A"
    },
    {
      "allocation": 40,
      "custom_experience": false,
      "id": "Test Segment B"
    }
  ],
  "trigger": {
    "is_pipeline_based": false,
    "trigger_type": "immediately"
  }
}
```

### result\_page

Data that can be used to get the next and previous page of a Data API results object.

*   `count` (_integer (int32)_) The number of returned documents.
*   `db_start_record_` (_integer (int32)_) The zero-based index of the record that we want to start with, used to optimize special handling
*   `start` (_integer (int32)_) The zero-based index of the first search hit to include in the result.

### ab\_test\_group

Document representing an A/B Test Group

*   `allocation` (_integer (int32)_) Test Group percentage allocation
*   `custom_experience` (_boolean_) Flag to determine if this Test Group is a customer experience
*   `description` (_string_) Test Group description
*   `id` (_string_) Test group id

_Example_

```
{
  "allocation": 20,
  "custom_experience": false,
  "id": "Control"
}
```

### ab\_test\_segment

Document representing an A/B Test Segment

*   `allocation` (_integer (int32)_) Test Group percentage allocation
*   `custom_experience` (_boolean_) Flag to determine if this Test Group is a customer experience
*   `description` (_string_) Test Group description  
    Maximum length: 4000.
*   `id` (_string_) Test group id  
    Minimum length: 1. Maximum length: 40.
*   `link` (_string_)
*   `preferences` (_array of object_) Preferences which this segment has as experiences
*   `promotions` (_array of object_) Promotions which this segment has as experiences
*   `slot_configs` (_array of object_) Slot configurations which this segment has as experiences
*   `sorting_rules` (_array of object_) Sorting rules which this segment has as experiences
*   `stats` (_ab\_test\_segment\_stats_) Statistics about the segment

_Example_

```
{
  "allocation": 10,
  "description": "modified description",
  "id": "my-segment",
  "link": "https://example.com/s/-/dw/data/{version}/sites/SiteGenesis/ab_tests/my-abtest/segments/my-segment"
}
```

### ab\_test\_trigger

Document representing an A/B Test trigger.

*   `categories` (_array of string_) The list of categories. This is a modifiable attribute when trigger type is 'category\_page\_view' only
*   `is_pipeline_based` (_boolean_) The flag indicating if the trigger is based on pipelines. This is a computed attribute and cannot be modified
*   `pipeline_calls` (_array of string_) The list of pipeline name and start node combinations (for example, Account-Show). This is a modifiable attribute when trigger type is 'pipeline\_calls' only
*   `trigger_type` (_string_) The type of the trigger. Defaults to 'immediately' if not specified on create  
    Allowed values: `immediately`, `category_page_view`, `home_page_view`, `pipeline_call`.

_Example_

```
{
  "is_pipeline_based": false,
  "trigger_type": "immediately"
}
```

### ab\_test\_segment\_stats

*   `adds_to_baskets` (_integer (int32)_)
*   `average_adds_per_basket` (_number (double)_)
*   `average_adds_per_basket_std_error` (_number (double)_)
*   `average_discount_amount` (_number (double)_)
*   `average_discount_amount_std_error` (_number (double)_)
*   `average_discount_amount_with_coupon` (_number (double)_)
*   `average_discount_amount_with_coupon_std_error` (_number (double)_)
*   `average_discount_amount_without_coupon` (_number (double)_) The standard error for the average amount discounted for orders without using a coupon
*   `average_discount_amount_without_coupon_std_error` (_number (double)_) Units sold per hour
*   `average_order_value` (_number (double)_)
*   `average_order_value_std_error` (_number (double)_)
*   `average_revenue_per_visit` (_number (double)_)
*   `average_revenue_per_visit_std_error` (_number (double)_)
*   `average_units_added_per_basket` (_number (double)_)
*   `average_units_adder_per_basket_std_error` (_number (double)_)
*   `average_units_per_order_std_error` (_number (double)_)
*   `average_units_per_visit` (_number (double)_)
*   `average_units_per_visit_std_error` (_number (double)_)
*   `basket_rate` (_number (double)_)
*   `baskets` (_number (double)_)
*   `checkout_rate` (_number (double)_)
*   `checkouts` (_integer (int32)_)
*   `conversion_rate` (_number (double)_)
*   `discount_amount_with_coupon` (_number (double)_)
*   `discount_amount_without_coupon` (_number (double)_)
*   `orders` (_integer (int32)_)
*   `revenue` (_number (double)_)
*   `total_discount_amount` (_number (double)_)
*   `units` (_number (double)_)
*   `units_added_to_baskets` (_number (double)_)
*   `visitors` (_integer (int32)_)
*   `visits` (_integer (int32)_)

### bool\_filter

Document representing a boolean filter.

A boolean filter allows you to combine other filters into (possibly recursive) logical expression trees. A boolean filter is configured with a boolean operator (AND, OR, NOT) and a list of filters the operator relates to. If multiple filters are given to a boolean NOT operator, this is interpreted as a NOT upon a boolean OR of the given filters.

**Example:** (id="myId" AND coupon\_id="couponOne")

query: {
filtered\_query: {
query: { match\_all\_query: {} },
filter: {
bool\_filter: {
operator: "and",
filters: \[
{ term\_filter: { field: "id", operator: "is", values: \["myId"\] } },
{ term\_filter: { field: "coupon\_id", operator: "is", values: \["couponOne"\] } }
\]
}
}
}
}

**Example:** (id="holidaySale" OR redemption\_count BETWEEN(1, 20)

query: {
filtered\_query: {
query: { match\_all\_query: {} },
filter: {
bool\_filter: {
operator: "or",
filters: \[
{ term\_filter: { field: "id", operator: "is", values: \["holidaySale"\] } },
{ range\_filter: { field: "redemption\_count", from: 1, to: 20 } }
\]
}
}
}
}

**Example:** NOT(enabled=false OR coupon\_id="special")

query: {
filtered\_query: {
query: { match\_all\_query: {} },
filter: {
bool\_filter: {
operator: "not",
filters: \[
{ term\_filter: { field: "enabled", operator: "is", values: \[false\] } },
{ term\_filter: { field: "coupon\_id", operator: "is", values: \["special"\] } }
\]
}
}
}
}

*   `filters` (_array of filter_) A list of filters, which are logically combined by an operator.
*   `operator` (_string_, required) The logical operator the filters are combined with.  
    Allowed values: `and`, `or`, `not`.

### bool\_query

A boolean query allows construction of full logical expression trees consisting of other queries (usually term and text queries). A boolean query basically has 3 sets of clauses that 'must', 'should' and / or 'must not' match. If 'must', 'must\_not', or 'should' appear in the same boolean query, they are combined logically using the AND operator. The difference between must and should operators is that the must operator requires all subqueries to match whereas the should operator only requires one match

**Example:** (id = 'foo' AND description LIKE 'bar')

query: {
bool\_query: {
must: \[
{ term\_query: { fields: \["id"\], operator: "is", values: \["foo"\] } },
{ text\_query: { fields: \["description"\], search\_phrase: "bar" } }
\]
}
}

**Example:** (id = 'foo' OR description LIKE 'bar')

query: {
bool\_query: {
should: \[
{ term\_query: { fields: \["id"\], operator: "is", values: \["foo"\] } },
{ text\_query: { fields: \["description"\], search\_phrase: "bar" } }
\]
}
}

**Example:** (NOT (id = 'foo' AND description LIKE 'bar'))

query: {
bool\_query: {
must\_not: \[
{ term\_query: { fields: \["id"\], operator: "is", values: \["foo"\] } },
{ text\_query: { fields: \["description"\], search\_phrase: "bar" } }
\]
}
}

**Example:** ((coupon\_id LIKE "limit" AND description LIKE "limit per customer") AND NOT (enabled=false))

query: {
bool\_query: {
must: \[
{ text\_query: { fields: \[ "coupon\_id" \], search\_phrase: "limit" } },
{ text\_query: { fields: \[ "description" \], search\_phrase: "limit per customer" } }
\],
must\_not: \[
{ term\_query: { fields: \[ "enabled" \], operator: "is", values: \[false\] } }
\]
}
}

*   `must` (_array of query_) List of queries that must match.
*   `must_not` (_array of query_) List of queries that must not match.
*   `should` (_array of query_) List of queries that should match (i.e., at least one query must match).

### filter

Document representing a filter.

A filter contains a set of objects that define criteria used to select records. A filter can contain one of the following:

*   term\_filter - matches records where a field (or fields) exactly match some simple value (including null).
    
*   range\_filter - matches records where a field value lies in a specified range.
    
*   query\_filter - provides filtering based on a query.
    
*   bool\_filter - provides filtering of records using a set of filters combined with a specified operator.
    

Type: `any`.

### filtered\_query

A filtered query allows to filter the result of a (possibly complex) query using a (possibly complex) filter.

**Example:**

query : {
filtered\_query: {
query: {
text\_query: { fields: \["coupon\_id"\], search\_phrase: "disabled" }
},
filter: {
term\_filter: {
field: "enabled", operator: "is", values: \[ false \]
}
}
}
}

*   `filter` (_filter_, required) The (possibly complex) filter object.
*   `query` (_query_, required) The query object.

### match\_all\_query

A match all query simply matches all documents (namespace and document type). This query comes in handy if you just want to filter a search result or really do not have any constraints.

**Example:**

query: {
match\_all\_query: {}
}

Type: `any`.

### nested\_query

A nested query queries nested documents that are part of a larger document. The classical example is a product master with variants (in one big document) where you want to constrain a search to masters that have variants that match multiple constraints (like color = blue AND size = M). This query is not compatible with some search types. **Example:** finds all the documents that has firstname = "John" and lastname = "Doe"

{
"query": {
"bool\_query": {
"must": \[
{
"nested\_query": {
"path": "order.shipping\_addresses",
"query": {
"bool\_query": {
"must": \[
{
"bool\_query": {
"must": \[
{
"term\_query": {
"fields": \[ "order.shipping\_addresses.first\_name" \],
"operator": "is",
"values": \[ "John" \]
}
}
\]
}
},
{
"bool\_query": {
"must": \[
{
"term\_query": {
"fields": \[ "order.shipping\_addresses.last\_name" \],
"operator": "is",
"values": \[ "Doe" \]
}
}
\]
}
}
\]
}
},
"score\_mode": "avg"
}
}
\]
}
}
}

*   `path` (_string_, required)
*   `query` (_query_, required)
*   `score_mode` (_string_)  
    Allowed values: `avg`, `total`, `max`, `none`.

### query\_filter

Document representing a query filter. A query filter wraps any query and allows it to be used as a filter.

**Example:** (coupon\_id contains "disabled" AND (enabled=false OR active=false))

query : {
filtered\_query: {
query: { text\_query: { fields: \["coupon\_id"\], search\_phrase: "disabled" } },
filter: {
query\_filter: {
query: {
term\_query: { fields: \["enabled","active"\], operator: "is", values: \[ false \] }
}
}
}
}
}

*   `query` (_query_, required) The query to use as a filter.

### range2\_filter

Document representing a range comparison with a range filter, named Range2Filter.

A Range2Filter allows you to restrict a search result to hits where a range defined by specified attributes has a certain relationship to a specified range.

The first range (R1) is defined by a pair of attributes ("from\_field" and "to\_field") that specify the extent of a range, such as the attributes "valid\_from" and "valid\_to".

The second range (R2) is defined by "from\_value" and "to\_value".

The filter mode specifies the method used to compare the two ranges:

*   overlap: R1 overlaps fully or partially with R2
    
*   containing: R1 contains R2
    
*   contained: R1 is contained in R2
    

The range filter supports several value types, and relies on the natural sorting of the value type for range interpretation. Value ranges can be open-ended (at one end only). You can configure whether the lower and upper bounds are inclusive or exclusive.

A range 2 filter is useful for general restrictions that can be shared between searches (like a static date range) because the filter result is cached in memory. Range filters are not appropriate if the range is expected to be different for every query (for example, if the user controls the date range down to the hour via a UI control). Range filters are inclusive by default.

**Example:** (valid dates overlap with the range January 1, 2007 through January 1, 2017)

"query" : {
"filtered\_query": {
"filter": {
"range2\_filter": {
"from\_field": "valid\_from",
"to\_field": "valid\_to",
"filter\_mode":"overlap",
"from\_value": "2007-01-01T00:00:00.000Z",
"to\_value": "2017-01-01T00:00:00.000Z"
}
},
"query": { "match\_all\_query": {} }
}
}

*   `filter_mode` (_string_) Compare mode: overlap, containing, or contained. If not specified, the default is overlap.  
    Allowed values: `overlap`, `containing`, `contained`.
*   `from_field` (_string_, required) The field name of the field that starts the first range.
*   `from_inclusive` (_boolean_) Indicates whether the lower bound of the second range is inclusive. If not specified, the default is true. Set to false to make the lower bound exclusive.
*   `from_value` (_object_) The lower bound of the second range. If not specified, the range is open-ended with respect to the lower bound. You can't leave both the lower and upper bounds open-ended.
*   `to_field` (_string_, required) The field name of the field that ends the first range.
*   `to_inclusive` (_boolean_) Indicates whether the upper bound of the second range is inclusive. If not specified, the default is true. Set to false to make the lower bound exclusive.
*   `to_value` (_object_) The upper bound of the second range. If not specified, the range is open-ended with respect to the upper bound. You can't leave both the upper and lower bounds open-ended.

### range\_filter

Document representing a range filter.

A range filter allows you to restrict a search result to hits that have values for a given attribute that fall into a given value range. The range filter supports several value types, and relies on the natural sorting of the value type for range interpretation. Value ranges can be open-ended (at one end only). You can configure whether the lower and upper bounds are inclusive or exclusive.

A range filter is useful for general restrictions that can be shared between searches (like a static date range) because the filter result is cached in memory. Range filters are not appropriate if the range is expected to be different for every query (for example, if the user controls the date range down to the hour via a UI control). Range filters are inclusive by default.

**Example:** ( redemption\_count BETWEEN (0,10\] )

query: {
filtered\_query: {
query: { match\_all\_query: {} },
filter: {
range\_filter: {
field: "redemption\_count",
from: 0,
to: 10,
from\_inclusive: false
}
}
}
}

*   `field` (_string_, required) The search field.
*   `from` (_object_) The lower bound of the filter range. If not specified, the range is open-ended with respect to the lower bound. You can't leave both the lower and upper bounds open-ended.
*   `from_inclusive` (_boolean_) Indicates whether the lower bound of the range is inclusive. If not specified, the default is true. Set to false to make the lower bound exclusive.
*   `to` (_object_) The upper bound of the filter range. If not specified, the range is open-ended with respect to the upper bound. You can't leave both the upper and lower bounds open-ended.
*   `to_inclusive` (_boolean_) Indicates whether the upper bound of the range is inclusive. If not specified, the default is true. Set to false to made the upper bound exclusive.

### term\_filter

Document representing a term filter.

A term filter allows you to restrict a search result to hits that match (exactly) one of the values configured for the filter. A term filter is useful for general restrictions that can be shared between searches. Use term filters whenever the criterion you filter on is a shared property of multiple searches (for example, like filtering by an order status). Use term filters for fields that have a discrete and small set of values only.

**Example:** (id="my\_id")

query: {
filtered\_query: {
query: { match\_all\_query: {} },
filter: {
term\_filter: {
field: "id",
operator: "is",
values: \["my\_id"\]
}
}
}
}

**Example:** (id IN ("my\_id","other\_id"))

query: {
filtered\_query: {
query: { match\_all\_query: {} },
filter: {
term\_filter: {
field: "id",
operator: "one\_of",
values: \["my\_id","other\_id"\]
}
}
}
}

**Example:** (description=NULL)

query: {
filtered\_query: {
query: { match\_all\_query: {} },
filter: {
term\_filter: {
field: "description",
operator: "is\_null"
}
}
}
}

*   `field` (_string_, required) The filter field.
*   `operator` (_string_, required) The operator to compare the field's values with the given ones.  
    Allowed values: `is`, `one_of`, `is_null`, `is_not_null`, `less`, `greater`, `not_in`, `neq`.
*   `values` (_array of object_) The filter values.

### term\_query

A term query matches one (or more) value(s) against one (or more) document field(s). A document is considered a hit if one of the values matches (exactly) with at least one of the given fields. The operator "is" can only take one value, while "one\_of" can take multiple values. If multiple fields are specified, they are combined using the OR operator. The `less` and `greater` operators are not compatible with some search types. To query based on numeric bounds in those cases, you can use a range filter on a filtered query .

**Elastic only** : If used with multiple fields, the query is internally handled as a boolean OR of DisjointMaxQueries (with the dismax matching a value against all fields). The dismax makes sure that a document carrying a single term in multiple fields does not get higher scores than a document matching multiple terms in multiple fields.

**Example:** (id="my\_id")

query: {
term\_query: {
fields: \["id"\],
operator: "is",
values: \["my\_id"\]
}
}

**Example:** (id IN ("my\_id","other\_id"))

query: {
term\_query: {
fields: \["id"\],
operator: "one\_of",
values: \["my\_id","other\_id"\]
}
}

**Example:** (id=null)

query: {
term\_query: {
fields: \["description"\],
operator: "is\_null"
}
}

**Example:** ((id IN ('generic', 'keyword')) OR (description IN ('generic', 'keyword'))

query: {
term\_query: {
fields: \["id", "description"\],
operator: "one\_of",
values: \["generic","keyword"\]
}
}

*   `fields` (_array of string_, required) The document field(s) the value(s) are matched against, combined with the operator.  
    Minimum items: 1.
*   `operator` (_string_, required) Returns the operator to use for the term query.  
    Allowed values: `is`, `one_of`, `is_null`, `is_not_null`, `less`, `greater`, `not_in`, `neq`.
*   `values` (_array of object_) The values the field(s) are compared against, combined with the operator.

### text\_query

A text query is used to match some text (i.e. a search phrase possibly consisting of multiple terms) against one or multiple fields. In case multiple fields are provided, the phrase conceptually forms a logical OR over the fields. In this case, the terms of the phrase basically have to match the text that would result from concatenating all given fields.

**Example:** (coupon\_id contains "xmas" )

query: {
text\_query: {
fields: \["coupon\_id"\],
search\_phrase: "xmas"
}
}

**Example:** (coupon\_id contains "xmas" OR description contains "xmas")

query: {
text\_query: {
fields: \["description", "coupon\_id"\],
search\_phrase: "xmas"
}
}

**Example:** (description contains "holiday" AND description contains "bojo")

query: {
text\_query: {
fields: \["description"\],
search\_phrase: "holiday bogo"
}
}

*   `fields` (_array of string_, required) The document fields the search phrase has to match.  
    Minimum items: 1.
*   `search_phrase` (_string_, required) A search phrase which may consist of multiple terms.