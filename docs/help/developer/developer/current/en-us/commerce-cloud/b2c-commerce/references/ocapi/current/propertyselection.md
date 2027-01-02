---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 45c385b4ed38ee10f05d8c97cdd957b16ab43126c4b30fe3a1c34848b36eba2f
title: OCAPI Property Selection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/references/ocapi/current/propertyselection.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/propertyselection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1bc530590bdb89310d3b1faa324981e472ace5eb14967202273fee5090b7f88
products:
  - B2C Commerce
---
# OCAPI Property Selection

Property selectors reduce the number of resource properties retrieved by the API, so you can get only those properties you care about, while reducing network bandwidth.

You can specify property selectors for all resource types; to do so, you set the `select` parameter on the request. The actual selector value must be enclosed within parentheses. The following table lists the different capabilities of property selectors for different `select` parameter values:

| Capability                                                                                                                                                         | Value of select parameter                                         |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------- |
| Include properties of all levels, including complex properties.                                                                                                    | `(**)`                                                            |
| Include properties of top level, except complex properties.                                                                                                        | `(*)`                                                             |
| Include a single property.                                                                                                                                         | (price) (+price)                                                  |
| Exclude a single property.                                                                                                                                         | (-price)                                                          |
| Include the child document properties.                                                                                                                             | (variation_attributes.(\*\*))                                     |
| Return only the first document in array. Index starts with 0.                                                                                                      | (variation_attributes[0].(\*\*))                                  |
| Return only the first 5 documents in array. Index starts with 0.                                                                                                   | (variation_attributes[0:4].(\*\*))                                |
| Return only the second, fourth, and sixth document in array. Index starts with 0.                                                                                  | (variation_attributes[1,3,5].(\*\*))                              |
| Return only documents in array that match the filter. Filter expression syntax is `?(_boolean_expression_)`. Supported Operators: `==`, `!=`, `<=`, `>=`, `<`, `>` | (variation_attributes[?(@.name=='color')].(\*\*))                 |
| Combine OR (\|\|) and AND (&&) in a filter.                                                                                                                        | (variation_attributes[?(@.name=='color' && @.id=='size')].(\*\*)) |

You can specify a single property name or a comma-separated list of property names enclosed by parentheses. The following example shows how you can select the `name`, `id`, and `variation_attributes` properties of the product resource instance:

```txt
REQUEST:
GET /dw/shop/v24_5/products/123/variations?select=(name,id,variation_attributes.(**)) HTTP/1.1
Host: example.com
Accept: application/json

RESPONSE:
HTTP/1.1 200 OK
Content-Length: 29
Content-Type: application/json; charset=UTF-8

{
  "_v" : "24.5",
  "name":"foo",
  "id":"123",
  "variation_attributes":[{
    "id":"color",
    "name":"Color",
    "values":[{
       "value":"red",
       "name":"Red",
       "description":""
    },
    {
       "value":"blue",
       "name":"Blue",
       "description":""
    }]
  },
  {
    "id":"size",
    "name":"Size",
    "values":[{
       "value":"M",
       "name":"Medium",
       "description":""
    },
    {
       "value":"L",
       "name":"Large",
       "description":""
    }]
  }]
}

```

To select a child property, remember to accurately specify all of the result levels. The following example shows a filtered order search with a select that goes three levels deep to select and sort by fields on the retrieved order records.

```txt
REQUEST:
POST /dw/shop/v24_5/order_search HTTP/1.1
Host: example.com
Accept: application/json
{
  "query" : {
    "filtered_query": {
      "filter": {
        "range_filter": {
          "field": "creation_date",
          "from": "2020-03-08T00:00:00.000Z",
          "to": "2020-03-10T00:00:00.000Z"
        }
      },
      "query" : {
        "match_all_query": {}
      }
    }
  },
  "select" : "(hits.(data.(creation_date,confirmation_status,total)))",
  "sorts" : [{"field":"creation_date", "sort_order":"asc"}]
}


RESPONSE:
HTTP/1.1 200 OK
Content-Length: 29
Content-Type: application/json; charset=UTF-8

{
  "_v":"24.5",
  "_type":"order_search_result",
  "hits": [
    {
      "_type":"order_search_hit",
      "data": {
        "_type":"order",
        "creation_date":"2020-03-08T04:15:00.000Z",
        "confirmation_status":"confirmed",
        "total":19.95
      }
    },
    {
      "_type":"order_search_hit",
      "data": {
        "_type":"order",
        "creation_date":"2020-03-08T07:30:00.000Z",
        "confirmation_status":"confirmed",
        "total":75.29
      }
    }
  ]
}

```

## Localized and SiteSpecific Properties

There are two types of properties, where an extra selector element is required: _Localized<?>_ and _SiteSpecific<?>_.

Values of _Localized_ properties depend on the locale, therefore a valid locale has to be included in the selector. An example of such a property is a product name. Whether a property is localized is typically noted in the property description.

For instance, this selector chooses all results with a certain name in the _default_ locale.

```
(data[?(@.name.default=='Product+Name')].(**))
```

_SiteSpecific_ properties are attributes where a value of the property depends on the selected site. The site-specific value is to be accessed with _default@Site._ As an example, a product’s validity dates are a site-specific date-time property.

This is an example of a selector that queries for results with a site-specific property being equal to a value for the site _SiteGenesis_:

```
(data[?(@.valid_from.default@SiteGenesis=='2016-02-21T04:00:00.000Z')].(**))
```
