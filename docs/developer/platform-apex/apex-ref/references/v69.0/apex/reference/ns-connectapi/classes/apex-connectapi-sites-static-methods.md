---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 911456386aa2fde01450ea99a57014dc3b359b3834e800d78196be173e6aff61
title: Sites Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-sites-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-sites-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 449fb0351254ab2106088447f5fe6031e4713d246bf7a13c0aa04a2cfc6fda7e
products:
  - Salesforce Platform
---

# Sites Class

Search an Experience Cloud site.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## Sites Methods

These methods are for `Sites`. All methods are static.

-   **[searchSite(siteId, queryTerm, pageToken, pageSize, language)](#searchsitesiteid-queryterm-pagetoken-pagesize-language)**  


    Search an Experience Cloud site.


### `searchSite(siteId, queryTerm, pageToken, pageSize, language)`

Search an Experience Cloud site.

#### API Version

54.0

#### Available to Guest Users

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.SiteSearchResult searchSite(String siteId, String queryTerm, String pageToken, Integer pageSize, String language)`



#### Parameters

- _siteId_

    - : Type: String

      ID for the Experience Cloud site.

- _queryTerm_

    - : Type: String

      White-space separated words used to search for relevant content. Provide a maximum of 1024 characters, composed of up to 32 words and white spaces. Logical operators aren’t supported.

- _pageToken_

    - : Type: String

      Specifies the base64 encoded page token. Page tokens are returned as part of the response. If unspecified, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 240. If you pass in `null`, the default size is 25.

- _language_

    - : Type: String

      Language locale for the context user. If unspecified or if the specified language locale isn’t available, the default value is `en_US`.

#### Return Value

Type: [`ConnectApi.SiteSearchResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-site-search-result.md)

