---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bad8fdd3185c7c30c5fcaee3761dc60193e66a73468e60e6ead1665d9d11929c
title: Get a List of Objects If Metadata Has Changed
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/do-me/describe-global-with-ifmodified-header.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/describe-global-with-ifmodified-header.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc2504db12f00697456ad88e21499eab78b7452a30bdd99e3e1e0be5d86f9e0e
products:
  - Salesforce Platform
---

# Get a List of Objects If Metadata Has Changed

Use the Describe Global resource and the `If-Modified-Since` HTTP header to determine if an object’s metadata has changed.

You can include the `If-Modified-Since` header with a date in `EEE, dd MMM yyyy HH:mm:ss z` format when you use the [Describe Global](https://developer.salesforce.com/docs/platform/api-rest/resources/resources-describeglobal.md) resource. If you do, response metadata is returned only if an available object’s metadata has changed since the provided date. If no metadata has been modified since the provided date, a `304 Not Modified` status code is returned with no response body.

The following example assumes that no changes have been made to objects after March 23, 2015.

If changes to an object were made after March 23, 2015, the response body contains metadata for all available objects. For an example, see [Get a List of Objects](https://developer.salesforce.com/docs/platform/api-rest/guide/dome-describeglobal.md).

## Example Describe Global request

`/services/data/v68.0/sobjects`

## Example `If-Modified-Since` header used with request

`If-Modified-Since: Tue, 23 Mar 2015 00:00:00 GMT`

## Example response body

No response body returned

## Example response status code

```nolang
HTTP/1.1 304 Not Modified
Date: Wed, 25 Jul 2015 00:05:46 GMT
```

