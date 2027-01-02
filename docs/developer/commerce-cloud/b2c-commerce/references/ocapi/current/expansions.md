---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3edbe44dd9d8419ef7071f04d76cf7dcf937672eb397f3a5a088999bd272fef9
title: OCAPI Expansions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/references/ocapi/current/expansions.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/expansions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f864151c80ded804d7c4bef94b5b99f3559fb2681f30ca09145b03729ebb4b8d
products:
  - B2C Commerce
---
# OCAPI Expansions

To minimize network traffic and server CPU usage, the Open Commerce API sometimes uses a technique called _expansion_. This technique intentionally omits parts of a selected resource, reducing the size of the overall response. However, if you want to include the parts that are omitted by default, you can explicitly request the omitted parts by using the _expand_ query parameter. This parameter specifies a comma-separated list of entities that you want expanded, identifying each of them by name.

The _`products`_ and _`product_search`_ resources support the expansion technique. A resource type that enables expansions is structured into a base resource and one or more subresources. For the `*products*` resource, the base resource is `*/products/{id}*`, and two of its subresources are `*/products/{id}/prices*` and `*/products/{id}/variations*`.

By default, the base resource returns only a basic subset of properties. A subresource returns not only the base properties but also subresource specific properties (for example, price properties). The name of the subresource is used as the _expand_ query parameter value.

The examples below show how expansion works.

## Base Resource

Request to base resource without _expand_ parameter specified. Response document contains only some basic properties.

```txt
REQUEST:
GET /dw/shop/v24_5/products/123 HTTP/1.1

RESPONSE:
HTTP/1.1 200 OK
Content-Length: 67
Content-Type: application/json; charset=UTF-8
Cache-Control: max-age=60,must-revalidate

{
  "id":"123",
  "name":"Ultimate T-Shirt XXXL"
}
```

## Sub Resource

Two requests to separate subresources. A subresource response document contains the basic properties plus subresource specific properties.

```txt
REQUEST 1:
GET /dw/shop/v24_5/products/123/availability HTTP/1.1

RESPONSE 1:
HTTP/1.1 200 OK
Content-Length: 67
Content-Type: application/json; charset=UTF-8
Cache-Control: max-age=60,must-revalidate

{
  "id":"123",
  "name":"Ultimate T-Shirt XXXL",
  "orderable":true
}
```

```txt
REQUEST 2:
GET /dw/shop/v24_5/products/123/prices HTTP/1.1

RESPONSE 2:
HTTP/1.1 200 OK
Content-Length: 67
Content-Type: application/json; charset=UTF-8
Cache-Control: max-age=60,must-revalidate

{
  "id":"123",
  "name":"Ultimate T-Shirt XXXL",
  "price":14.65
}
```

## Base Resource With Expand

Single request with _expand_ parameter. The response document contains the basic properties plus the specific properties of each subresource named in _expand_ parameter values.

```txt
REQUEST:
GET /dw/shop/v24_5/products/123?expand=availability,prices HTTP/1.1

RESPONSE:
HTTP/1.1 200 OK
Content-Length: 67
Content-Type: application/json; charset=UTF-8
Cache-Control: max-age=60,must-revalidate

{
  "id":"123",
  "name":"Ultimate T-Shirt XXXL",
  "orderable":true,
  "price":14.65
}
```
