---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ddbdefe77cd8326bc4d0c1964193adb69053ec7191003015fc837c669371550d
title: Search Managed Content
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/graphql/managed-content-search.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/managed-content-search.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1973c58801da84916ade7f5fcb3dd5b44727501d312275fb9f91eabe2a30c2fd
products:
  - Salesforce CMS
---
# Search Managed Content

| AVAILABLE API VERSION |
| --------------------- |
| API v67.0 and later   |

The `searchContentInChannels` operation searches for published content across one or more CMS channels. Each piece of content appears only once in the results, even if it's published to multiple channels. Results are ordered by relevance, with the best matches appearing first.

## Simple Search Query

Here's a basic example of a keyword search for content across two CMS channels. The results include the content ID, title, and content type.

```
query searchContent {
  managed_content {
    search {
      searchContentInChannels(
        searchIdentifiers:{
          channelIds: ["0apxx0000000002AAA","0apxx0000000001AAA"]
        }
        keyword: "product announcement"
      ) {
        total
        offset
        pageSize
        items {
          managedContentId
          title
          contentType
        }
      }
    }
  }
}
```

The search query uses these arguments.

- `searchIdentifiers` - (Required) Specifies which channels, sites, or UI bundles to search. At least one of `channelIds`, `siteIds`, or `uibundleIds` must be provided and not empty. The `siteIds` and `uibundleIds` resolve to their associated CMS channels and combine with `channelIds` to determine the full set of channels to search.
  - `channelIds` - An array of CMS channel IDs to search. Specify up to 5 IDs.
  - `siteIds` - An array of site IDs to search. Specify up to 5 IDs.
  - `uibundleIds` - An array of UI bundle IDs to search. Specify up to 5 IDs.
- `keyword` - (Required) Search keyword to match against content. Must be between 3-5000 characters.
- `language` - The language variant of the content. The format is an IETF locale code, such as `en_US`, `fr`, `pt_BR`.
- `pagination` - Controls the number of results returned and the starting offset.
  - `limit` - Controls how many items are returned per page. Must be between 1-25. The default is 10.
  - `offset`- Zero-based starting position. Must be greater than or equal to 0. The default is 0.
- `taxonomyExpression` - A JSON encoded string filter for ContentTaxonomyTerm IDs. Values must be taxonomy term IDs, not term labels. Supports operators: `AND`, `OR`, `NOT`, `parent`, `taxonomy`
- `contentTypeFQNs` - An array of CMS content types. Specify between 1-50 strings. You don't need to specify an exact match of a content type's fully qualified name (FQN). For example, if you specify "news," the search result returns content of type `sfdc_cms__image`.

## Search with Multiple Arguments

This example shows how to combine multiple arguments to refine your search. In this case, the API searches for English news content in 2 channels. The paginated search results show 20 items per page, and they include content delivery and channel details.

```
query searchWithFilters {
  managed_content {
    search {
      searchContentInChannels(
        searchIdentifiers:{
          channelIds: ["0apxx0000000002AAA","0apxx0000000001AAA"]
        }
        keyword: "product announcement"
        language: "en_US"
        contentTypeFQNs: ["sfdc_cms__news"]
        pagination: { limit: 20, offset: 0 }
      ) {
        total
        offset
        pageSize
        items {
          managedContentId
          title
          contentType
          language
          managedContentChannelDeliveryDetails {
            contentUrl
            publishedDate
            managedContentChannelDetails {
              id
              name
            }
          }
        }
      }
    }
  }
}
```

## Search by Site or UI Bundle

Instead of specifying `channelIds` directly, you can search by `siteIds` or `uibundleIds`. Each site or UI bundle ID gets resolved to its associated managed content channel automatically. You can combine `channelIds`, `siteIds`, and `uibundleIds` in the same request, and the full set of channels searched is the combination of all three identifiers.

```
query searchContentBySite {
  managed_content {
    search {
      searchContentInChannels(
        searchIdentifiers:{
          siteIds: ["0DMxx0000000001GAA"]
        }
        keyword: "product announcement"
      ) {
        total
        offset
        pageSize
        items {
          managedContentId
          title
          contentType
        }
      }
    }
  }
}
```

## See Also

- [_GraphQL API Developer Guide_: Schema Structure](https://developer.salesforce.com/docs/platform/graphql/guide/schema-structure.html)
