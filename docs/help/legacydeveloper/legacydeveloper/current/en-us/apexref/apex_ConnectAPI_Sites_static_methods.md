---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: b4ac09a999c540b78a125029c1f0b5b493ebf333a2f1995af86513e1a22004aa
title: Sites Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_ConnectAPI_Sites_static_methods.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_Sites_static_methods.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43b687570d432d6d85f05b1d8677842ef52ec6144242eeca122d034ee194bfed
description: Search an Experience Cloud site.These methods are for Sites. All methods are static.Search an Experience Cloud site.
---
# Sites Class

Search an Experience Cloud site.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_connect_api.htm "The ConnectApi namespace (also called Connect in Apex) provides classes for accessing the same data available in Connect REST API. Use Connect in Apex to create custom experiences in Salesforce.")

## Sites Methods

These methods are for Sites. All methods are static.

- **[searchSite(siteId, queryTerm, pageToken, pageSize, language)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_Sites_static_methods.htm#apex_ConnectAPI_Sites_searchSite_1)**  
    Search an Experience Cloud site.

### searchSite(siteId, queryTerm, pageToken, pageSize, language)

Search an Experience Cloud site.

#### API Version

54.0

#### Available to Guest Users

54.0

#### Requires Chatter

No

#### Signature

public static ConnectApi.SiteSearchResult searchSite(String siteId, String queryTerm, String pageToken, Integer pageSize, String language)

#### Parameters

siteId

Type: String

ID for the Experience Cloud site.

queryTerm

Type: String

White-space separated words used to search for relevant content. Provide a maximum of 1024 characters, composed of up to 32 words and white spaces. Logical operators aren’t supported.

pageToken

Type: String

Specifies the base64 encoded page token. Page tokens are returned as part of the response. If unspecified, the first page is returned.

pageSize

Type: Integer

Specifies the number of items per page. Valid values are from 1 through 240. If you pass in null, the default size is 25.

language

Type: String

Language locale for the context user. If unspecified or if the specified language locale isn’t available, the default value is en\_US.

#### Return Value

Type: [ConnectApi.SiteSearchResult](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_site_search_result.htm "Site search result.")