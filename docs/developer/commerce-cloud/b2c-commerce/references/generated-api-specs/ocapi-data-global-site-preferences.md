---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5e50ab573201572a173b3b6719d9cf7968eb556d4739f1d3517fa9d6d66b11a
title: Data Global Site Preferences (deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/references/generated-api-specs/ocapi-data-global-site-preferences.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/ocapi-data-global-site-preferences
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41fb0f1f32a0be4762079baad14eb40efb1bdfc3ba6a6467e30ee987fd9386e6
products:
  - B2C Commerce
---
Data Global Site Preferences (deprecated)

# Data Global Site Preferences (deprecated)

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

### POST Search Preferences

`POST /site_preferences/preference_groups/{group_id}/{instance_type}/preference_search`

Operation ID: `Search Preferences`. Tags: site\_preferences. Security: oauth2\_application.

Search preferences across sites in the specified preference group and instance.

The query attribute specifies a complex query that can be used to narrow down the search.

The following is a list of searchable fields:

*   id - String
    
*   display\_name - Localized String
    
*   description - Localized String
    
*   value\_type\* - one of {string, int, double, text, html, date, image, boolean, money, quantity, datetime, email, password, set\_of\_string, set\_of\_int, set\_of\_double, enum\_of\_string, enum\_of\_int}
    

*   value\_type can only be joined with other attributes using a conjunction (AND).

Note that only searchable attributes can be used in sorting.

Note: If instance type sandbox is used, the preference values of development instance type will be returned as fallback.

This endpoint may return the following faults:

*   400 - MalformedSearchParameterException - Indicates the query is ill-formed.
*   404 - CustomPreferenceGroupNotFoundException - Indicates the preference group is not found.

#### Parameters

*   `instance_type` (path, string, required) An instance type, one of {staging,development,sandbox,production}.
*   `group_id` (path, string, required) The ID of the preference group.
*   `mask_passwords` (query, boolean) The preference values of type Password are masked when set.
*   `expand` (query, array of string) The expand "value" is available to retrieve value definitions of the attribute definition.

#### Request body (required)

Media type: `application/json, text/xml`. Schema: `search_request`.

#### Responses

*   **400** `MalformedSearchParameterException` - Indicates the query is ill-formed.
    
    Media type: `application/json, text/xml`. Schema: `fault`.
    
*   **404** `CustomPreferenceGroupNotFoundException` - Indicates the preference group is not found.
    
    Media type: `application/json, text/xml`. Schema: `fault`.
    
*   **default**
    
    Media type: `application/json, text/xml`. Schema: `preference_value_search_result`.
    

### GET Get Preference

`GET /site_preferences/preference_groups/{group_id}/{instance_type}/preferences/{preference_id}`

Operation ID: `Get Preference`. Tags: site\_preferences. Security: oauth2\_application.

Get a preference across sites in the specified preference group and instance.

Note: If instance type sandbox is used, the preference values of development instance type will be returned as fallback.

This endpoint may return the following faults:

*   404 - CustomPreferenceGroupNotFoundException - Indicates the preference group is not found.
*   404 - PreferenceNotFoundException - Indicates the preference is not found.

#### Parameters

*   `instance_type` (path, string, required) An instance type, one of {staging,development,sandbox,production}.
*   `group_id` (path, string, required) The ID of the preference group.
*   `preference_id` (path, string, required) The ID of the preference to retrieve.  
    Minimum length: 1.
*   `mask_passwords` (query, boolean) The preference values of type Password are masked when set.

#### Responses

*   **404** `CustomPreferenceGroupNotFoundException` - Indicates the preference group is not found. or `PreferenceNotFoundException` - Indicates the preference is not found.
    
    Media type: `application/json, text/xml`. Schema: `fault`.
    
*   **default**
    
    Media type: `application/json, text/xml`. Schema: `preference_value`.
    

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

### preference\_value\_search\_result

Document representing a preference value search result.

*   `count` (_integer (int32)_) The number of returned documents
*   `data` (_array of object_)
*   `db_start_record_` (_integer (int32)_) The zero-based index of the record that we want to start with, used to optimize special handling  
    Minimum: 0.
*   `expand` (_array of string_) List of expansions to be applied to each search results. Expands are optional
*   `hits` (_array of preference\_value_) The sorted array of search hits. Can be empty.
*   `next` (_result\_page_) The data that can be used (as parameters on the search request) to retrieve the next result page.
*   `previous` (_result\_page_) The data that can be used (as parameters on the search request) to retrieve the previous result page.
*   `query` (_query_) The query passed into the search
*   `select` (_string_) The field to be selected.
*   `sorts` (_array of sort_) The list of sort clauses configured for the search request. Sort clauses are optional.
*   `start` (_integer (int32)_) The zero-based index of the first search hit to include in the result.  
    Minimum: 0.
*   `total` (_integer (int32)_) The number of returned documents

_Example_

```
{
  "count": 1,
  "hits": [
    {
      "attribute_definition": {
        "description": {
          "default": "Enum Of String Attribute"
        },
        "display_name": {
          "default": "Enum Of String Attribute"
        },
        "effective_id": "c_EnumOfStringAttr",
        "externally_defined": false,
        "externally_managed": false,
        "id": "EnumOfStringAttr",
        "key": false,
        "link": "https://example.com/s/-/dw/data/{version}/system_object_definitions/SitePreferences/attribute_definitions/EnumOfStringAttr",
        "localizable": false,
        "mandatory": false,
        "min_length": 0,
        "multi_value_type": false,
        "order_required": false,
        "queryable": true,
        "read_only": false,
        "requires_encoding": false,
        "searchable": false,
        "set_value_type": false,
        "site_specific": false,
        "system": false,
        "value_definitions": [
          {
            "display_value": {
              "default": "Enum Of String Value 1"
            },
            "id": "EnumOfStringValue1",
            "position": 0,
            "value": "EnumOfStringValue1"
          },
          {
            "display_value": {
              "default": "Enum Of String Value 2"
            },
            "id": "EnumOfStringValue2",
            "position": 1,
            "value": "EnumOfStringValue2"
          },
          {
            "display_value": {
              "default": "Enum Of String Value 3"
            },
            "id": "EnumOfStringValue3",
            "position": 2,
            "value": "EnumOfStringValue3"
          }
        ],
        "value_type": "enum_of_string",
        "visible": false
      },
      "id": "EnumOfStringAttr",
      "site_values": {
        "SiteGenesis": "EnumOfStringValue1",
        "SiteGenesis-Customization": "EnumOfStringValue2"
      }
    }
  ],
  "query": {
    "bool_query": {
      "must": [
        {
          "text_query": {
            "fields": [
              "id"
            ],
            "search_phrase": "EnumOfStringAttr"
          }
        }
      ]
    }
  },
  "select": "(**)",
  "start": 0,
  "total": 1
}
```

### preference\_value

Represents a single preference value

*   `attribute_definition` (_object\_attribute\_definition_) The attribute definition for this preference
*   `description` (_object (localized)_) Description of the attribute
    
    Additional properties: `string`.
    
*   `display_name` (_object (localized)_) Display name for the attribute
    
    Additional properties: `string`.
    
*   `id` (_string_) The id of the attribute
*   `site_values` (_object_) The value of this attribute
    
    Additional properties: `object`.
    
*   `value_type` (_string_) The type of this attribute.  
    Allowed values: `string`, `int`, `double`, `text`, `html`, `date`, `image`, `boolean`, `money`, `quantity`, `datetime`, `email`, `password`, `set_of_string`, `set_of_int`, `set_of_double`, `enum_of_string`, `enum_of_int`, `unknown`.

_Example_

```
{
  "attribute_definition": {
    "description": {
      "default": "Enum Of String Attribute"
    },
    "display_name": {
      "default": "Enum Of String Attribute"
    },
    "effective_id": "c_EnumOfStringAttr",
    "externally_defined": false,
    "externally_managed": false,
    "id": "EnumOfStringAttr",
    "key": false,
    "link": "https://example.com/s/-/dw/data/{version}/system_object_definitions/SitePreferences/attribute_definitions/EnumOfStringAttr",
    "localizable": false,
    "mandatory": false,
    "min_length": 0,
    "multi_value_type": false,
    "order_required": false,
    "queryable": true,
    "read_only": false,
    "requires_encoding": false,
    "searchable": false,
    "set_value_type": false,
    "site_specific": false,
    "system": false,
    "value_definitions": [
      {
        "display_value": {
          "default": "Enum Of String Value 1"
        },
        "id": "EnumOfStringValue1",
        "position": 0,
        "value": "EnumOfStringValue1"
      },
      {
        "display_value": {
          "default": "Enum Of String Value 2"
        },
        "id": "EnumOfStringValue2",
        "position": 1,
        "value": "EnumOfStringValue2"
      },
      {
        "display_value": {
          "default": "Enum Of String Value 3"
        },
        "id": "EnumOfStringValue3",
        "position": 2,
        "value": "EnumOfStringValue3"
      }
    ],
    "value_type": "enum_of_string",
    "visible": false
  },
  "id": "EnumOfStringAttr",
  "site_values": {
    "SiteGenesis": "EnumOfStringValue1",
    "SiteGenesis-Customization": "EnumOfStringValue2"
  }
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

### result\_page

Data that can be used to get the next and previous page of a Data API results object.

*   `count` (_integer (int32)_) The number of returned documents.
*   `db_start_record_` (_integer (int32)_) The zero-based index of the record that we want to start with, used to optimize special handling
*   `start` (_integer (int32)_) The zero-based index of the first search hit to include in the result.

### object\_attribute\_definition

Document representing a attribute definition

*   `creation_date` (_string (date-time)_)
*   `default_value` (_object\_attribute\_value\_definition_) The default value of this attribute. It can be updated, but not created.
*   `description` (_object (localized)_) The localized description of the attribute.
    
    Additional properties: `string`.
    
*   `display_name` (_object (localized)_) The localized name presented to the user in forms.
    
    Additional properties: `string`.
    
*   `effective_id` (_string_) The effective ID, which is c\_id if the attribute is custom, and just the id otherwise. It is read only.
*   `externally_defined` (_boolean_) Flag indicating if this attribute is externally defined.
*   `externally_managed` (_boolean_) Flag indicating if this attribute is externally managed.
*   `field_height` (_integer (int32)_) The height of the field for this attribute in the editor.
*   `field_length` (_integer (int32)_) The length of the field for this attribute in the editor.
*   `id` (_string_) The user supplied ID of the attribute.
*   `key` (_boolean_) Flag indicating if this is a key attribute.
*   `last_modified` (_string (date-time)_)
*   `link` (_string_) The URL that is used to get this instance. Value is computed and read-only.
*   `localizable` (_boolean_) Flag indicating if this attribute can be localized.
*   `mandatory` (_boolean_) Flag indicating if a value is mandatory for the attribute.
*   `max_value` (_number (double)_) The maximum possible value for this attribute.
*   `min_length` (_integer (int32)_) The minimum length of the field for this attribute.
*   `min_value` (_number (double)_) The minimum possible value for this attribute.
*   `multi_value_type` (_boolean_)
    
    True if the attribute can have multiple values.
    
    Attributes of the following types are multi-value capable:
    
    *   set\_of\_int
        
    *   set\_of\_number
        
    *   set\_of\_string
        
    
    Additionally, attributes of the following types can be multi-value enabled:
    
    *   enum\_of\_int
        
    *   enum\_of\_string
        
*   `order_required` (_boolean_) Flag indicating if this attribute is required for order of the attribute model's product. The set of these can be used in order line items.
*   `queryable` (_boolean_) Returns true if the attribute definition is explicitly marked queryable. If no explicit queryable is found and the attribute value type belongs to a queryable type, true is returned too. In all other cases false is returned. Value is computed and read-only.
*   `read_only` (_boolean_) Flag indicating if this attribute is read-only. It is read only.
*   `regular_expression` (_string_) A regular expression that defines the legal values for this attribute.
*   `requires_encoding` (_boolean_) Flag indicating if this attribute can be encoded using the encoding="off" flag in ISML templates. It is read only.
*   `scale` (_integer (int32)_) The minimum number of fraction digits for a value of this attribute.
*   `searchable` (_boolean_) Flag indicating if this attribute is searchable.
*   `set_value_type` (_boolean_) Flag indicating if this attribute is of type 'Set of'. It is read only.
*   `site_specific` (_boolean_) Flag indicating if this attribute is site-specific.
*   `system` (_boolean_) Flag indicating if this attribute is a system attribute.
*   `unit` (_object (localized)_) The unit of measure for this attribute.
    
    Additional properties: `string`.
    
*   `value_definitions` (_array of object\_attribute\_value\_definition_) A set of values that are possible for this attribute. It is read only.
*   `value_type` (_string_) The type of this attribute.  
    Allowed values: `string`, `int`, `double`, `text`, `html`, `date`, `image`, `boolean`, `money`, `quantity`, `datetime`, `email`, `password`, `set_of_string`, `set_of_int`, `set_of_double`, `enum_of_string`, `enum_of_int`, `unknown`.
*   `visible` (_boolean_) Flag indicating if this attribute is visible.

_Example_

```
{
  "description": {
    "default": "Description",
    "es": "mia description"
  },
  "display_name": {
    "default": "default name",
    "es": "nombre"
  },
  "id": "MyAttributeDefinition",
  "key": false,
  "link": "https://example.com/s/-/dw/data/{version}/custom_object_definitions/Global_String/attribute_definitions/MyAttributeDefinition",
  "localizable": true,
  "mandatory": false,
  "queryable": true,
  "searchable": false,
  "site_specific": false,
  "system": false,
  "value_type": "string",
  "visible": false
}
```

### object\_attribute\_value\_definition

Document representing a attribute definition

*   `description` (_object (localized)_) A description of the attribute value.
    
    Additional properties: `string`.
    
*   `display_value` (_object (localized)_) A display name that can be used to present this value in the user interface. For example, the value might be '1' but the display name might be 'Order Exported'.
    
    Additional properties: `string`.
    
*   `id` (_string_) The ID of the attribute value.
*   `position` (_number (double)_) The position of the attribute value within the set of attribute values.
*   `value` (_object_) The value of the attribute.

_Example_

```
{
  "display_value": {
    "default": "Enum Of String Value 1"
  },
  "id": "EnumOfStringValue1",
  "position": 0,
  "value": "EnumOfStringValue1"
}
```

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