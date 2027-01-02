---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca98bee67447b967f30bf064e1672de3c4321846b77092a01576707db66c4ee3
title: OCAPI Metadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/references/ocapi/current/metadata.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92a7babb2d5183e8f6ce48405ab3ed67902edf94498d5ed93f0324ac316e9894
products:
  - B2C Commerce
---
# OCAPI Metadata

The Open Commerce API provides data about itself (metadata). You can obtain API metadata by accessing an own API, the _meta_ API. This API can be accessed like the shop and the data API, but with version 1 as API version. The meta API provides information about

- [A list of available APIs](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/metadata.md#list-of-apis)
- [A list of available versions for an API](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/metadata.md#list-of-versions)
- [A list of resources and their descriptions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/metadata.md#list-of-resource-descriptions)
- [A list of accessible documents](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/metadata.md#list-of-documents)
- [A description for a single document](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/metadata.md#show-document-information)

To access the Meta API, you have to send an _Authorization: Bearer_ [OAuth token](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/oauth.md) with every request, which is obtained via Account Manager. With the client ID, used to create the access token, the access to all resources via OCAPI settings is proofed and only the available resources and documents are shown. The results may differ, depending on the context used to access the metadata. In the context of a specific site, the OCAPI settings of the site are used to check the access rights for the requesting client and show him only the resources he’s allowed to access. The same applies to accessing the metadata in a global context, where the global OCAPI settings are used to retrieve only the metadata the client is allowed to access.

The Meta API responses are cached in the page cache for 24 hours. This means that the cache for the metadata is automatically cleared with page cache clearing.

## List of APIs

The following example lists which APIs are available:

```txt
REQUEST:
GET /dw/meta/v1/rest HTTP/1.1
Host: example.com
Accept: application/json
Authorization: Bearer <access_token>

RESPONSE:
HTTP/1.1 200 OK
Content-Type: application/json;charset=UTF-8
Cache-Control: max-age=900,must-revalidate
Content-Length: 741
{
    "apis": [
    {
        "link": "https://example.com/s/-/dw/meta/v1/rest/data",
        "name": "data"
    },
    {
        "link": "https://example.com/s/-/dw/meta/v1/rest/meta",
        "name": "meta"
    },
    {
        "link": "https://example.com/s/-/dw/meta/v1/rest/shop",
        "name": "shop"
    }]
}
```

## List of Versions

The following example lists which API versions are available:

```txt
REQUEST:
GET /dw/meta/v1/rest/data HTTP/1.1
Host: example.com
Accept: application/json
Authorization: Bearer <access_token>

RESPONSE:
HTTP/1.1 200 OK
Content-Type: application/json;charset=UTF-8
Cache-Control: max-age=900,must-revalidate
Content-Length: 741
{
    "versions": [
    {
        "link": "https://example.com/s/-/dw/meta/v1/rest/data/v14_2",
        "name": "14.2",
        "status": "deprecated"
    },
    {
        "link": "https://example.com/s/-/dw/meta/v1/rest/data/v14_6",
        "name": "14.6",
        "status": "deprecated"
    },
    ...
    {
        "link": "https://example.com/s/-/dw/meta/v1/rest/data/v23_1",
        "name": "24.5",
        "status": "current"
    }
    ]
}
```

## List of Resource Descriptions

The retrieved document is for using with _swagger_ in version [2.0](https://github.com/swagger-api/swagger-spec/blob/master/versions/2.0.md) and lists all resource paths with their input-parameters and return type descriptions. The following example lists supported resource URIs:

```txt
REQUEST:
GET /dw/meta/v1/rest/data/v23_1 HTTP/1.1
Host: example.com
Accept: application/json
Authorization: Bearer <access_token>
x-dw-pretty-print: true

RESPONSE:
HTTP/1.1 200 OK
Content-Type: application/json;charset=UTF-8
Cache-Control: max-age=900,must-revalidate
Content-Length: 5981
{
    "info":
    {
        "version": "24.5",
        "title": "Data API"
    },
    "swagger": "2.0",
    "basePath": "https://example.com/s/-/dw/data/v23_1",
    "paths":
    {
        "/customer_search":
        {
            "post":
            {
                "operationId": "customerSearchcustomer_search",
                "responses":
                {
                    "default":
                    {
                        "schema":
                        {
                            "$ref": "#/definitions/customer_search_result"
                        }
                    }
                },
                "tags": [
                    "customer_search"
                ],
                "parameters": [
                {
                    "in": "body",
                    "required": true,
                    "schema":
                    {
                        "$ref": "#/definitions/customer_search_request"
                    },
                    "name": "body"
                }]
            }
        },
        ...
    },
    "definitions":
    {
        ...,
        "customer_search_result":
        {
            "properties":
            {
                "count":
                {
                    "format": "int32",
                    "type": "integer"
                },
                "hits":
                {
                    "items":
                    {
                        "$ref": "customer_search_hit"
                    },
                    "type": "array"
                },
                ...
            },
            "id": "customer_search_result"
        },
        ...
    }
}
```

## List of Documents

The following example lists all available documents for an API in a specific version:

```txt
REQUEST:
GET /dw/meta/v1/rest/data/v23_1/documents HTTP/1.1
Host: example.com
Accept: application/json
Authorization: Bearer <access_token>
x-dw-pretty-print: true

RESPONSE:
HTTP/1.1 200 OK
Content-Type: application/json;charset=UTF-8
Cache-Control: max-age=900,must-revalidate
Content-Length: 741
{
    "data": [
    {
        "id": "credentials",
        "link": "https://example.com/s/-/dw/meta/v1/rest/data/v23_1/documents/credentials"
    },
    {
        "id": "customer",
        "link": "https://example.com/s/-/dw/meta/v1/rest/data/v23_1/documents/customer"
    },
    {
        "id": "customer_address",
        "link": "https://example.com/s/-/dw/meta/v1/rest/data/v23_1/documents/customer_address"
    },
    ...]
}
```

## Show Document Information

The following example shows the metadata for a requested document for an API in a specific version:

```txt
REQUEST:
GET /dw/meta/v1/rest/data/v23_1/documents/customer_address_result HTTP/1.1
Host: example.com
Accept: application/json
Authorization: Bearer <access_token>
x-dw-pretty-print: true

RESPONSE:
HTTP/1.1 200 OK
Content-Type: application/json;charset=UTF-8
Cache-Control: max-age=900,must-revalidate
Content-Length: 741
{
    "properties":
    {
        "count":
        {
            "format": "int32",
            "type": "integer"
        },
        "data":
        {
            "items":
            {
                "$ref": "https://example.com/s/-/dw/meta/v1/rest/data/v23_1/documents/customer_address"
            },
            "type": "array"
        },
        "next":
        {
            "type": "string"
        },
        ...
    }
}

```

Also it’s possible to include the child document definitions by adding a query parameter _children=embedded_:

```txt
REQUEST:
GET /dw/meta/v1/rest/data/v23_1/documents/customer_address_result?children=embedded HTTP/1.1
Host: example.com
Accept: application/json
Authorization: Bearer <access_token>

RESPONSE:
HTTP/1.1 200 OK
Content-Type: application/json;charset=UTF-8
Cache-Control: max-age=900,must-revalidate
Content-Length: 741
{
    "properties":
    {
        "count":
        {
            "format": "int32",
            "type": "integer"
        },
        "data":
        {
            "items":
            {
                "customer_address":
                {
                    "required": [
                        "address_id",
                        "country_code",
                        "last_name"
                    ],
                    "properties":
                    {
                        "address1":
                        {
                            "maxLength": 256,
                            "type": "string"
                        },
                        ...
                    }
                }
            },
            "type": "array"
        },
        ...
    },
    "id": "customer_address_result"
}
```
