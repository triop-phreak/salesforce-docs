---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0cfb3be75ba57bf5dc1d4a4a7a23804813f6dec27d38a54e6c5b328a1ee58281
title: Use the New Managed Content GraphQL API to Search for CMS Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cms_managed_content_graphql_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cms_managed_content_graphql_api.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 989c6863dba9ce327282e9b31cc009350937dbe79598f0501b57b8434c69a9ad
description: The new Managed Content API family provides GraphQL operations for searching and retrieving CMS content. With this API, developers can search content across CMS channels, sites, or UI bundles, filter by content type and taxonomy, retrieve localized content variants, access delivery details, and paginate through search results.
products:
  - Cross Cloud
release: "262"
---
# Use the New Managed Content GraphQL API to Search for CMS Content

The new Managed Content API family provides GraphQL operations for searching and retrieving CMS content. With this API, developers can search content across CMS channels, sites, or UI bundles, filter by content type and taxonomy, retrieve localized content variants, access delivery details, and paginate through search results.

**Where:** This feature is available in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This feature is available starting July 9, 2026.

**How:** Access the Managed Content API through the `managedContent` field on the `Query` operation type.

Here’s an example of a keyword search for English content across two CMS channels. This search returns paginated results with content details, delivery details, and channel details.

```

query searchContent {
query SearchManagedContent {
  managed_content {
    search {
      searchContentInChannels(
  			searchIdentifiers:{
          channelIds: ["0apSB0000000001","0apSB0000000002"]
        }
        keyword: "product announcement"
        language:"en_US"
        pagination:{ offset:0, limit:25 }
      ) {
        total
        pageSize
        items {
          managedContentId
          managedContentKey
          title
          contentType
          language
          taxonomies
          managedContentChannelDeliveryDetails {
            contentUrl
            publishedDate
            managedContentChannelDetails {
              id
              name
              type
            }
          }
        }
      }
    }
  }
}

```

#### See Also

- [_CMS Developer Guide_: Managed Content GraphQL API Family](https://developer.salesforce.com/docs/platform/cms/guide/managed-content-intro.html)