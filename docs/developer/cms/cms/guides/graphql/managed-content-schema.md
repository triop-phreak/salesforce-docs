---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ca8bf730ea6af75101135625821fef1dc71187603a4db0b7e222a4bc60fc38b
title: Response Structure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/graphql/managed-content-schema.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/managed-content-schema.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44d6cae1c8d0f5a15ccfa8d5e792d666d9c6792a63287b98fc2ffcbfac26e39e
products:
  - Salesforce CMS
---
# Response Structure

| AVAILABLE API VERSION |
| --------------------- |
| API v67.0 and later   |

The Managed Content API uses several types to represent search results, content items, and channel delivery information. This guide describes the schema structure and field definitions.

## Response Structure

### ManagedContentSearchResultPage Type

The `ManagedContentSearchResultPage` type is the top-level response object that contains paginated search results.

```
type ManagedContentSearchResultPage {
  total: Int!
  offset: Int!
  pageSize: Int!
  items: [ManagedContentSearchResultItem!]!
}
```

The `ManagedContentSearchResultPage` type contains these fields.

- `total` - Total number of matching results across all pages
- `offset` - Zero-based offset of the first item in this result page
- `pageSize` - Number of items returned per page
- `items` - Array of content items in this result page

### ManagedContentSearchResultItem Type

The `ManagedContentSearchResultItem` type represents individual content items in the search results.

```
type ManagedContentSearchResultItem {
  managedContentId: ID!
  managedContentKey: String!
  title: String!
  contentType: String!
  language: String
  taxonomies: [String!]
  managedContentChannelDeliveryDetails: [ManagedContentChannelDeliveryDetails!]
}
```

The `ManagedContentSearchResultItem` type contains these fields.

- `managedContentId` - Unique identifier for the CMS content item, such as `20Yxx000000001XEAQ`
- `managedContentKey` - Content key used for deduplication across channels
- `title` - Title of the CMS content item
- `contentType` - Fully qualified name of the content type, such as `news`, `sfdc_cms__image`
- `language` - IETF-style locale code indicating the language variant, such as `en_US`, `fr`
- `taxonomies` - Array of associated taxonomy term identifiers
- `managedContentChannelDeliveryDetails` - Array of delivery details for each CMS channel where the content is published

### ManagedContentChannelDeliveryDetails Type

The `ManagedContentChannelDeliveryDetails` type contains channel-specific delivery information for content.

```
type ManagedContentChannelDeliveryDetails {
  managedContentChannelDetails: ManagedContentChannelDetails!
  contentUrl: String
  publishedDate: String
}
```

The `ManagedContentChannelDeliveryDetails` type contains these fields.

- `managedContentChannelDetails` - Information about the channel
- `contentUrl` - URL where the content is accessible on the channel
- `publishedDate` - Date string that indicates when the content item was published to the channel. The date is in ISO 8601 format.

### ManagedContentChannelDetails Type

The `ManagedContentChannelDetails` type contains information about the CMS channel where the content was published.

```
type ManagedContentChannelDetails {
  id: ID!
  name: String!
  type: String
}
```

The `ManagedContentChannelDetails` type contains these fields.

- `id` - Unique identifier for the channel, such as `0apxx000000001XAAQ`
- `name` - Name of the channel
- `type` - The channel type, such as `public`

## Example Response

Here's an example of a complete search response.

```
{
  "data": {
    "managed_content": {
      "search": {
        "searchContentInChannels": {
          "total": 42,
          "offset": 0,
          "pageSize": 10,
          "items": [
            {
              "managedContentId": "20Yxx000000001XEAQ",
              "managedContentKey": "product-announcement-2024",
              "title": "New Product Launch Announcement",
              "contentType": "news",
              "language": "en_US",
              "taxonomies": ["terms/product-news", "terms/announcements"],
              "managedContentChannelDeliveryDetails": [
                {
                  "managedContentChannelDetails": {
                    "id": "0apxx000000001XAAQ",
                    "name": "Customer Portal",
                    "type": "public"
                  },
                  "contentUrl": "https://example.com/content/product-announcement-2024",
                  "publishedDate": "2024-03-15T10:30:00Z"
                }
              ]
            }
          ]
        }
      }
    }
  },
  "errors": []
}
```

## See Also

- [_GraphQL API Developer Guide_: Schema Structure](https://developer.salesforce.com/docs/platform/graphql/guide/schema-structure.html)
