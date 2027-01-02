---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4100871758ebcbe7054da244d5de4833d7024f2d0d3df638a70deea48f8050e8
title: UrlRewriter Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-site/urlrewriter/apex-site-urlrewriter-reference.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-site-urlrewriter-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 034cc3e439b6410dbc978a2ae28590a6a076d3ff56ebb4cc45a3e66353f910d2
products:
  - Salesforce Platform
---

# UrlRewriter Interface

Enables rewriting Sites URLs.

## Namespace

[Site](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-site.md)

## Usage

Sites provides built-in logic that helps you display user-friendly URLs and links to site visitors. Create rules to rewrite URL requests typed into the address bar, launched from bookmarks, or linked from external websites. You can also create rules to rewrite the URLs for links within site pages. URL rewriting not only makes URLs more descriptive and intuitive for users, it allows search engines to better index your site pages.

For example, let's say that you have a blog site. Without URL rewriting, a blog entry's URL might look like this: `https://myblog.my.salesforce-sites.com/posts?id=003D000000Q0PcN`

To rewrite URLs for a site, create an Apex class that maps the original URLs to user-friendly URLs, and then add the Apex class to your site.

## UrlRewriter Methods

The following are methods for `UrlRewriter`. All are instance methods.

-   **[generateUrlFor(salesforceUrls)](#generateurlforsalesforceurls)**  


    Maps a list of Salesforce URLs to a list of user-friendly URLs.

-   **[mapRequestUrl(userFriendlyUrl)](#maprequesturluserfriendlyurl)**  


    Maps a user-friendly URL to a Salesforce URL.


### generateUrlFor(salesforceUrls)

Maps a list of Salesforce URLs to a list of user-friendly URLs.

#### Signature

`public System.PageReference[] generateUrlFor(System.PageReference[] salesforceUrls)`



#### Parameters

-   **_salesforceUrls_**:

    Type: [System.PageReference](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/pagereference/apex-system-pagereference.md)[]


#### Return Value

Type: [System.PageReference](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/pagereference/apex-system-pagereference.md)[]

#### Usage

You can use `List<PageReference>` instead of `PageReference[]`, if you prefer.

**important:** The size and order of the input list of Salesforce URLs must exactly correspond to the size and order of the generated list of user-friendly URLs. The `generateUrlFor` method maps input URLs to output URLs based on the order in the lists.

### mapRequestUrl(userFriendlyUrl)

Maps a user-friendly URL to a Salesforce URL.

#### Signature

`public System.PageReference mapRequestUrl(System.PageReference userFriendlyUrl)`



#### Parameters

-   **_userFriendlyUrl_**:

    Type: [System.PageReference](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/pagereference/apex-system-pagereference.md)


#### Return Value

Type: [System.PageReference](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/pagereference/apex-system-pagereference.md)

