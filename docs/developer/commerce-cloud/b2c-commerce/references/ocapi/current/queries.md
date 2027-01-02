---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3d64743f93b0debb6db0cabccda772ef5455db753a7754ee282f10c5dcb5fa5
title: Queries
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/references/ocapi/current/queries.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/queries.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: acaea23139cab7893e195da82a9a75620ebcfd40d71c1ee61b8a422a3102e80f
products:
  - B2C Commerce
---
# Queries

You can use queries to be selective about data returned by OCAPI, which reduces network bandwidth.

## query

A query contains a set of objects that define criteria used to select records. A query can contain one of the following:

- [`match_all_query`](#match_all_query) - returns all records.
- [`term_query`](#term_query) - matches records where a field (or fields) exactly match some simple value (including null).
- [`text_query`](#text_query) - matches records where a field (or fields) contain a search phrase.
- [`boolean_query`](#boolean_query) - formulates a complex boolean expression using query objects as criteria.
- [`filtered_query`](#filtered_query) - allows for filtering of records based on both a query and a filter.

Queries can also contain [nested queries](#nested_query).

### match_all_query

A match all query simply matches all documents (namespace and document type). This query comes in handy if you just want to filter a search result or really do not have any constraints.

**Example:**

```
"query":{
   "match_all_query":{}
}

```

### term_query

A term query matches one (or more) value(s) against one (or more) document field(s). A document is considered a hit if one of the values matches (exactly) with at least one of the given fields. The operator "is" can only take one value, while "one_of" can take multiple values. If multiple fields are specified, they are combined using the OR operator. The less and greater operators are not compatible with some search types. To query based on numeric bounds in those cases, you can use a [range filter](https://sfcclearning.com/infocenter/OCAPI/current/data/Documents/RangeFilter.php) on a [filtered query](https://sfcclearning.com/infocenter/OCAPI/current/data/Documents/FilteredQuery.php).

**Elastic only**: If used with multiple fields, the query is internally handled as a boolean OR of DisjointMaxQueries (with the dismax matching a value against all fields). The dismax makes sure that a document carrying a single term in multiple fields does not get higher scores than a document matching multiple terms in multiple fields.

**Example:** (id="my_id")

```
"query":{
   "term_query":{
      "fields":["id"],
      "operator":"is",
      "values":["my_id"]
   }
}
```

**Example:** (id IN ("my_id","other_id"))

```
"query":{
   "term_query":{
      "fields":["id"],
      "operator":"one_of",
      "values":[
         "my_id",
         "other_id"
      ]
   }
}
```

**Example:** (id=null)

```
"query":{
   "term_query":{
      "fields":[
         "description"
      ],
      "operator":"is_null"
   }
}
```

**Example:** ((id IN ('generic', 'keyword')) OR (description IN ('generic', 'keyword'))

```
"query":{
   "term_query":{
      "fields":[
         "id",
         "description"
      ],
      "operator":"one_of",
      "values":[
         "generic",
         "keyword"
      ]
   }
}
```

| Property | Type                                                                | Constraints                                | Description                                                                          |
| :------- | :------------------------------------------------------------------ | :----------------------------------------- | :----------------------------------------------------------------------------------- |
| fields   | [String]                                                            | mandatory=true, minItems=1, nullable=false | The document field(s), the value(s) are matched against, combined with the operator. |
| operator | Enum {is, one_of, is_null, is_not_null, less, greater, not_in, neq} | mandatory=true, nullable=false             | Returns the operator to use for the term query.                                      |
| values   | [Object]                                                            |                                            | The values, the field(s) are compared against, combined with the operator.           |

### text_query

A text query is used to match some text (i.e. a search phrase possibly consisting of multiple terms) against one or multiple fields. In case multiple fields are provided, the phrase conceptually forms a logical OR over the fields. In this case, the terms of the phrase basically have to match within the text, that would result in concatenating all given fields.

**Example:** (coupon_id contains "xmas" )

```
"query":{
   "text_query":{
      "fields":[
         "coupon_id"
      ],
      "search_phrase":"xmas"
   }
}
```

**Example:** (coupon_id contains "xmas" OR description contains "xmas")

```
"query":{
   "text_query":{
      "fields":[
         "description",
         "coupon_id"
      ],
      "search_phrase":"xmas"
   }
}
```

**Example:** (description contains "holiday" AND description contains "bojo")

```
"query":{
   "text_query":{
      "fields":[
         "description"
      ],
      "search_phrase":"holiday bogo"
   }
}
```

| Property      | Type     | Constraints                                | Description                                                 |
| :------------ | :------- | :----------------------------------------- | :---------------------------------------------------------- |
| fields        | [String] | mandatory=true, minItems=1, nullable=false | The document fields the search phrase has to match against. |
| search_phrase | String   | mandatory=true, nullable=false             | A search phrase, which may consist of multiple terms.       |

### boolean_query

A boolean query allows construction of full logical expression trees consisting of other queries (usually term and text queries). A boolean query basically has 3 sets of clauses that 'must', 'should' and / or 'must not' match. If 'must', 'must_not', or 'should' appear in the same boolean query, they are combined logically using the AND operator. **Example:** (id = 'foo' AND description LIKE 'bar')

```
"query":{
   "bool_query":{
      "must":[
         {
            "term_query":{
               "fields":[
                  "id"
               ],
               "operator":"is",
               "values":[
                  "foo"
               ]
            }
         },
         {
            "text_query":{
               "fields":[
                  "description"
               ],
               "search_phrase":"bar"
            }
         }
      ]
   }
}
```

**Example:** (id = 'foo' OR description LIKE 'bar')

```
"query":{
   "bool_query":{
      "should":[
         {
            "term_query":{
               "fields":[
                  "id"
               ],
               "operator":"is",
               "values":[
                  "foo"
               ]
            }
         },
         {
            "text_query":{
               "fields":[
                  "description"
               ],
               "search_phrase":"bar"
            }
         }
      ]
   }
}
```

**Example:** (NOT (id = 'foo' OR description LIKE 'bar'))

```
"query":{
   "bool_query":{
      "must_not":[
         {
            "term_query":{
               "fields":[
                  "id"
               ],
               "operator":"is",
               "values":[
                  "foo"
               ]
            }
         },
         {
            "text_query":{
               "fields":[
                  "description"
               ],
               "search_phrase":"bar"
            }
         }
      ]
   }
}
```

**Example:** ((coupon_id LIKE "limit" AND description LIKE "limit per customer") AND NOT (enabled=false))

```
"query":{
   "bool_query":{
      "must":[
         {
            "text_query":{
               "fields":[
                  "coupon_id"
               ],
               "search_phrase":"limit"
            }
         },
         {
            "text_query":{
               "fields":[
                  "description"
               ],
               "search_phrase":"limit per customer"
            }
         }
      ],
      "must_not":[
         {
            "term_query":{
               "fields":[
                  "enabled"
               ],
               "operator":"is",
               "values":[
                  false
               ]
            }
         }
      ]
   }
}
```

| Property | Type                                                                                           | Constraints | Description                          |
| :------- | :--------------------------------------------------------------------------------------------- | :---------- | :----------------------------------- |
| must     | [query {boolean_query, match_all_query, filtered_query, nested_query, term_query, text_query}] |             | List of queries that must match.     |
| must_not | [query {boolean_query, match_all_query, filtered_query, nested_query, term_query, text_query}] |             | List of queries that must not match. |
| should   | [query {boolean_query, match_all_query, filtered_query, nested_query, term_query, text_query}] |             | List of queries that should match.   |

Queries can be nested.

### filtered_query

A filtered query allows to filter the result of a (possibly complex) query using a (possibly complex) filter. **Example:**

```
"query":{
   "filtered_query":{
      "query":{
         "text_query":{
            "fields":[
               "coupon_id"
            ],
            "search_phrase":"disabled"
         }
      },
      "filter":{
         "term_filter":{
            "field":"enabled",
            "operator":"is",
            "values":[
               false
            ]
         }
      }
   }
}
```

| Property | Type                                                                                           | Constraints                    | Description                           |
| :------- | :--------------------------------------------------------------------------------------------- | :----------------------------- | :------------------------------------ |
| filter   | Filter {BoolFilter, QueryFilter, Range2Filter, RangeFilter, TermFilter}                        | mandatory=true, nullable=false | The (possibly complex) filter object. |
| query    | [query {boolean_query, match_all_query, filtered_query, nested_query, term_query, text_query}] | mandatory=true, nullable=false | The query object.                     |

### nested_query

A nested query queries nested documents that are part of a larger document. The classical example is a product master with variants (in one big document) where you want to constrain a search to masters that have variants that match multiple constraints (like color = blue AND size = M). This query is not compatible with some search types.

**Example:** finds all the documents that has firstname = "John" and lastname = "Doe"

```
{
  "query": {
    "bool_query": {
      "must": [
        {
          "nested_query": {
            "path": "order.shipping_addresses",
            "query": {
              "bool_query": {
                "must": [
                  {
                    "bool_query": {
                      "must": [
                        {
                          "term_query": {
                            "fields": [
                              "order.shipping_addresses.first_name"
                            ],
                            "operator": "is",
                            "values": [
                              "John"
                            ]
                          }
                        }
                      ]
                    }
                  },
                  {
                    "bool_query": {
                      "must": [
                        {
                          "term_query": {
                            "fields": [
                              "order.shipping_addresses.last_name"
                            ],
                            "operator": "is",
                            "values": [
                              "Doe"
                            ]
                          }
                        }
                      ]
                    }
                  }
                ]
              }
            },
            "score_mode": "avg"
          }
        }
      ]
    }
  }
}
```

| Property   | Type                                                                                           | Constraints                    |
| :--------- | :--------------------------------------------------------------------------------------------- | :----------------------------- |
| path       | [String]                                                                                       |                                |
| query      | [query {boolean_query, match_all_query, filtered_query, nested_query, term_query, text_query}] | mandatory=true, nullable=false |
| score_mode | Enum {avg, total, max, none}                                                                   |                                |
