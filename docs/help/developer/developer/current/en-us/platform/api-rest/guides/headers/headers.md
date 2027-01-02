---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ee307a339900ad838f6857453327408a3c6179768616c91cdba48e78ff16dc0
title: Headers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/headers/headers.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/headers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95693d820e70cdb6a36fee04122c676ece629fa36a48915406924c5ff9c0b5a4
products:
  - Salesforce Platform
---

# Headers

REST API supports several standard and custom HTTP headers, including both request headers and response headers.

- **[Assignment Rule Header](https://developer.salesforce.com/docs/platform/api-rest/guide/headers-autoassign.md)**


    The Assignment Rule header is a request header applied when creating or updating Accounts, Cases, or Leads. If enabled, the active assignment rules are used. If disabled, the active assignment rules are not applied. If a valid AssignmentRule ID is provided, the AssignmentRule is applied. If the header is not provided with a request, REST API defaults to using the active assignment rules.

- **[Call Options Header](https://developer.salesforce.com/docs/platform/api-rest/guide/headers-calloptions.md)**


    Specifies options for the client you’re using to access REST API resources. For example, you can provide a default namespace prefix so that you don’t need to specify the prefix in your code.

- **[Compression Headers](https://developer.salesforce.com/docs/platform/api-rest/intro/intro-rest-compression.md)**


    Use a compression header to compress a REST API request or response. Compression reduces the bandwidth required for a request, although it requires more processing power at your client. In most cases, this tradeoff benefits the overall performance of your application.

- **[Conditional Request Headers](https://developer.salesforce.com/docs/platform/api-rest/intro/intro-rest-conditional-requests.md)**


    Use a conditional request header to validate resources before accessing them. By setting a precondition in the header, you ensure that your request succeeds only if that precondition is met. This functionality helps you prevent mistakes and reject outdated requests when updating Salesforce data. You can implement a variety of techniques with conditional request headers, such as response caching.

- **[DPoP Headers](https://developer.salesforce.com/docs/platform/api-rest/intro/intro-oauth-and-connected-apps.md#protect-access-tokens-with-dpop)**


    If your external client app or connected app requires DPoP, send the access token in an `Authorization` header with the `DPoP` prefix, and a DPoP proof in a `DPoP` header.

- **[Duplicate Rule Header](https://developer.salesforce.com/docs/platform/api-rest/guide/headers-duplicaterules.md)**


    Configure options for duplicate rules. Salesforce uses duplicate rules to see if the record that is being created, updated, or upserted is a duplicate of an existing record. Duplicate rules are part of Duplicate Management.

- **[Limit Info Header](https://developer.salesforce.com/docs/platform/api-rest/guide/headers-api-usage.md)**


    This response header is returned in each request to REST API (except for calls to the Versions URI, `/`, which do not count towards your org’s limit). You can use the information to monitor API limits.

- **[MRU Header](https://developer.salesforce.com/docs/platform/api-rest/guide/headers-mru.md)**


    Defines if the record that is created, updated, upserted, or retrieved updates the list of most recently used (MRU) items. MRU items are shown in the Recent Items section of the sidebar in the Salesforce user interface. This header is available in API version 60.0 and later.

- **[Package Version Header](https://developer.salesforce.com/docs/platform/api-rest/guide/headers-packageversion.md)**


    Specifies the version of each package referenced by a client. A package version is a number that identifies the set of components and behavior contained in a package. This header can also be used to specify a package version when making calls to an Apex REST web service.

- **[Query Options Header](https://developer.salesforce.com/docs/platform/api-rest/guide/headers-queryoptions.md)**


    Specifies options used in a query, such as the query results batch size. Use this request header with the Query resource.

- **[Warning Header](https://developer.salesforce.com/docs/platform/api-rest/guide/headers-warning.md)**


    This header is returned if there are warnings, such as the use of a deprecated version of the API.
