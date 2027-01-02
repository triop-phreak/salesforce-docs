---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0335fa6ba56ec44e7ba32b4f3a0cb8c94b72942b140d5b20ed00a90fad167217
title: StandardObjectNameFeed
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/associated-objects/feed.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/feed.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ab7858aa67f9c488e5d1cb028baef4142007d4a79cb36e0825581861b3dd0d9
products:
  - Industry Solutions
---
# *StandardObjectName*Feed

StandardObjectNameFeed is the model for all feed objects associated with standard objects. These objects represent the posts and feed-tracked changes of a standard object.

The object name is variable and uses StandardObjectNameFeed syntax. For example, AccountFeed represents the posts and feed-tracked changes on an account record. For specific version information, see the documentation for the standard object.

## Supported Calls

`delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules

In the internal org, users can delete all feed items they created. This rule varies in Experience Cloud sites where threaded discussions and delete-blocking are enabled. Site members can delete all feed items they created, provided the feed items don't have content nested under them—like a comment, answer, or reply. Where the feed item has nested content, only feed moderators and users with the following permissions can delete threads:

- Modify All Data
- Modify All Records on the parent object, like Account for AccountFeed
- Moderate Chatter

**note:** Users with the Moderate Chatter permission can delete only the feed items and comments they can see. Only users with this permission can delete items in unlisted groups.

## Fields

### BestCommentId

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort

**Description:** The ID of the comment marked as best answer on a question post.

### Body

**Type:** textarea

**Properties:** Nillable, Sort

**Description:** The body of the post. Required when Type is `TextPost`. Optional when Type is `ContentPost` or `LinkPost`.

### CommentCount

**Type:** int

**Properties:** Filter, Group, Sort

**Description:** The number of comments associated with this feed item.

### ConnectionId

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort

**Description:** When a PartnerNetworkConnection modifies a record that is tracked, the CreatedBy field contains the ID of the system administrator. The ConnectionId contains the ID of the PartnerNetworkConnection. Available if Salesforce to Salesforce is enabled for your organization.

### InsertedById

**Type:** reference

**Properties:** Group, Nillable, Sort

**Description:** ID of the user who added this item to the feed. For example, if an application migrates posts and comments from another application into a feed, the InsertedBy value is set to the ID of the context user.

### isRichText

**Type:** boolean

**Properties:** Defaulted on create, Filter, Group, Sort

**Description:** Indicates whether the feed item Body contains rich text. If you post a rich text feed comment using SOAP API, set IsRichText to `true` and escape HTML entities from the body. Otherwise, the post is rendered as plain text.

Rich text supports the following HTML tags:

- `<p>`
- `<a>`
- `<b>`
- `<code>`
- `<i>`
- `<u>`
- `<s>`
- `<ul>`
- `<ol>`
- `<li>`
- `<img>`

**note:** Though the `<br>` tag isn't supported, you can use `<p>&nbsp;</p>` to create lines.

The `<img>` tag is accessible only through the API and must reference files in Salesforce similar to this example: `<img src="sfdc://069B0000000omjh"></img>`

In API version 35.0 and later, the system replaces special characters in rich text with escaped HTML. In API version 34.0 and prior, all rich text appears as a plain-text representation.

### LikeCount

**Type:** int

**Properties:** Filter, Group, Sort

**Description:** The number of likes associated with this feed item.

### LinkUrl

**Type:** url

**Properties:** Nillable, Sort

**Description:** The URL of a `LinkPost`.

### NetworkScope

**Type:** picklist

**Properties:** Group, Nillable, Restricted picklist, Sort

**Description:** Specifies whether this feed item is available in the default Experience Cloud site, a specific Experience Cloud site, or all sites. This field is available in API version 26.0 and later, if digital experiences is enabled for your org.

NetworkScope can have the following values:

- NetworkId—The ID of the Experience Cloud site in which the FeedItem is available. If left empty, the feed item is only available in the default Experience Cloud site.
- `AllNetworks`—The feed item is available in all Experience Cloud sites.

Note the following exceptions for NetworkScope:

- Only feed items with a Group or User parent can set a NetworkId or a null value for NetworkScope.
- For feed items with a record parent, users can set NetworkScope only to `AllNetworks`.
- You can't filter a feed item on the NetworkScope field.

### ParentId

**Type:** reference

**Properties:** Filter, Group, Sort

**Description:** ID of the record that is tracked in the feed. The detail page for the record displays the feed.

### RelatedRecordId

**Type:** reference

**Properties:** Group, Nillable, Sort

**Description:** ID of the ContentVersion record associated with a `ContentPost`. This field is null for all posts except `ContentPost`.

### Title

**Type:** string

**Properties:** Group, Nillable, Sort

**Description:** The title of the feed item. When the Type is `LinkPost`, the LinkUrl is the URL and this field is the link name.

### Type

**Type:** picklist

**Properties:** Filter, Group, Nillable, Restricted picklist, Sort

**Description:** The type of feed item. Values are:

- `ActivityEvent`—indirectly generated event when a user or the API adds a Task associated with a feed-enabled parent record (excluding email tasks on cases). Also occurs when a user or the API adds or updates a Task or Event associated with a case record (excluding email and call logging). For a recurring Task with CaseFeed disabled, one event is generated for the series only. For a recurring Task with CaseFeed enabled, events are generated for the series and each occurrence.
- `AdvancedTextPost`—created when a user posts a group announcement and, in Lightning Experience as of API version 39.0 and later, when a user shares a post.
- `AnnouncementPost`—Not used.
- `ApprovalPost`—generated when a user submits an approval.
- `BasicTemplateFeedItem`—Not used.
- `CanvasPost`—a post made by a canvas app posted on a feed.
- `CollaborationGroupCreated`—generated when a user creates a public group.
- `CollaborationGroupUnarchived`—Not used.
- `ContentPost`—a post with an attached file.
- `CreatedRecordEvent`—generated when a user creates a record from the publisher.
- `DashboardComponentAlert`—generated when a dashboard metric or gauge exceeds a user-defined threshold.
- `DashboardComponentSnapshot`—created when a user posts a dashboard snapshot on a feed.
- `LinkPost`—a post with an attached URL.
- `PollPost`—a poll posted on a feed.
- `ProfileSkillPost`—generated when a skill is added to a user's Chatter profile.
- `QuestionPost`—generated when a user posts a question.
- `ReplyPost`—generated when Chatter Answers posts a reply.
- `RypplePost`—generated when a user creates a Thanks badge in WDC.
- `TextPost`—a direct text entry on a feed.
- `TrackedChange`—a change or group of changes to a tracked field.
- `UserStatus`—automatically generated when a user adds a post. Deprecated.

### Visibility

**Type:** picklist

**Properties:** Filter, Group, Nillable, Restricted picklist, Sort

**Description:** Specifies whether this feed item is available to all users or internal users only. This field is available if digital experiences is enabled for your org.

Visibility can have the following values:

- `AllUsers`—The feed item is available to all users who have permission to see the feed item.
- `InternalUsers`—The feed item is available to internal users only.

Note the following exceptions for Visibility:

- For record posts, Visibility is set to `InternalUsers` for all internal users by default.
- External users can set Visibility only to `AllUsers`.
- On user and group posts, only internal users can set Visibility to `InternalUsers`.

## Usage

A feed for an object is automatically created when a user enables feed tracking for the object. Use feeds to track changes to records. For example, AccountFeed tracks changes to an account record. Use feed objects to retrieve the content of feed fields, such as type of feed or feed ID.

Note the following SOQL restrictions. No SOQL limit if logged-in user has the View All Data permission. If not, specify a `LIMIT` clause of 1,000 records or fewer. SOQL `ORDER BY` on fields using relationships is not available. Use `ORDER BY` on fields on the root object in the SOQL query.

## Objects That Support Feeds

Feed tracking is available for the following objects:

- [AccountFlattenedHierarchy](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/account-flattened-hierarchy.md)
- [AccountInternalOrgUnit](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/account-internal-org-unit.md)
- [AccountRole](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/account-role.md)
- [AssociatedLocation](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/associated-location.md)
- [Assortment](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/assortment.md)
- [AssortmentProduct](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/assortment-product.md)
- [AssortmentSpec](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/assortment-spec.md)
- [InternalOrgUnitUser](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/internal-org-unit-user.md)
- [Location](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/location.md)
- [LocationAssortment](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/location-assortment.md)
- [Order](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/order.md)
- [OrderItem](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/order-item.md)
- [OrderItemSpec](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/order-item-spec.md)
- [OrderItemSpecRule](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/order-item-spec-rule.md)
- [OrderSpec](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/order-spec.md)
- [OrderSpecOrderItemSpec](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/order-spec-order-item-spec.md)
- [ProductCatalog](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/product-catalog.md)
- [ProductCatalogQual](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/product-catalog-qual.md)
- [ProductCategory](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/product-category.md)
- [ProductCategoryProduct](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/product-category-product.md)
- [ProductInternalOrgUnit](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/product-internal-org-unit.md)
- [ProductUnitOfMeasure](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/product-unit-of-measure.md)
- [StoreAssortment](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/store-assortment.md)
- [UnitofMeasure](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/standard-objects/unit-of-measure.md)
