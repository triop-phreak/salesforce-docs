---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 31dd31fc63b24dc45ee4816923559b603669228b67eeac545a0cdfbbb6b48f8e
title: ConnectApi.FeedDirectoryItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-feed-directory-item.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-directory-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 763601937f322fc336d9b92208c5400b61a13a09f585b6fa80de279c0289c6ea
products:
  - Salesforce Platform
---

# ConnectApi.FeedDirectoryItem

Definition of a feed.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`feedElementsUrl`|String|Connect REST API resource URL for the feed elements.| |
|`feedItemsUrl`|String|Connect REST API resource URL for the feed items of a specific feed.|30.0–31.0|
|`feedType`|`ConnectApi​.FeedType` Enum|The feed type. One of these values:<ul><li>`Bookmarks`—Contains all feed items saved as bookmarks by the context user.</li><li>`Company`—Contains all feed items except feed items of type `TrackedChange`. To see the feed item, the user must have sharing access to its parent.</li><li>`DirectMessageModeration`—Contains all direct messages that are flagged for moderation. The Direct Message Moderation feed is available only to users with Moderate Experiences Chatter Messages permissions.</li><li>`DirectMessages`—Contains all feed items of the context user’s direct messages.</li><li>`Draft`—Contains all the feed items that the context user drafted.</li><li>`Files`—Contains all feed items that contain files posted by people or groups that the context user follows.</li><li>`Filter`—Contains the news feed filtered to contain feed items whose parent is a specified object type.</li><li>`Groups`—Contains all feed items from all groups the context user either owns or is a member of.</li><li>`Home`—Contains all feed items associated with any managed topic in an Experience Cloud site.</li><li>`Isolated`—Contains all the feed items and comments that are isolated.</li><li>`Landing`—Contains all feed items that best drive user engagement when the feed is requested. Allows clients to avoid an empty feed when there aren’t many personalized feed items.</li><li>`Moderation`—Contains all feed items that are flagged for moderation, except direct messages. The moderation feed is available only to users with Moderate Experiences Feeds permissions.</li><li>`Mute`—Contains all feed items that the context user muted.</li><li>`News`—Contains all updates for people the context user follows, groups the user is a member of, and files and records the user is following. Contains all updates for records whose parent is the context user.</li><li>`PendingReview`—Contains all feed items and comments that are pending review.</li><li>`People`—Contains all feed items posted by all people the context user follows.</li><li>`Record`—Contains all feed items whose parent is a specified record, which could be a group, user, object, file, or any other standard or custom object. When the record is a group, the feed also contains feed items that mention the group. When the record is a user, the feed contains only feed items on that user. You can get another user’s record feed.</li><li>`Streams`—Contains all feed items for any combination of up to 25 feed-enabled entities that the context user subscribes to in a stream. Examples of feed-enabled entities include people, groups, and records,</li><li>`To`—Contains all feed items with mentions of the context user. Contains feed items the context user commented on and feed items created by the context user that are commented on.</li><li>`Topics`—Contains all feed items that include the specified topic.</li><li>`UserProfile`—Contains feed items created when a user changes records that can be tracked in a feed. Contains feed items whose parent is the user and feed items that @mention the user. This feed is different than the news feed, which returns more feed items, including group updates. You can get another user’s user profile feed.</li></ul>|30.0|
|`feedUrl`|String|Connect REST API resource URL for a specific feed|30.0|
|`keyPrefix`|String|A *key prefix* is the first three characters of a record ID, which specifies the object type.<br/>For filter feeds, this value is the key prefix associated with the object type used to filter this feed. All feed items in this feed have a parent whose object type matches this key prefix value. For non-filter feeds, this value is `null`.|30.0|
|`label`|String|Localized label of the feed|30.0|

**See Also**  


-   [ConnectApi.FeedDirectory](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-directory.md)

