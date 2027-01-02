---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e268c1765f2195a948dd282085ab3d2a8434972887a2da84a3fa4e20edbadee
title: ConnectApi.UserDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-user-detail.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e0c413c3cd29589f5834611dd6394140b3b51a626c0e66db9b71dbb5f9ee939
products:
  - Salesforce Platform
---

# ConnectApi.UserDetail

Details about a user in an org.

Subclass of [ConnectApi.User](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user.md).

If the context user doesn’t have permission to see a property, its value is set to `null`.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`aboutMe`|String|Text from user's profile.|28.0|
|`address`|[`ConnectApi.Address`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-address.md)|User’s address.|28.0|
|`bannerPhoto`|[`ConnectApi.BannerPhoto`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-banner-photo.md)|User’s banner photo.|36.0|
|`chatterActivity`|[`ConnectApi.ChatterActivity`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-chatter-activity.md)|Chatter activity statistics.|28.0|
|`chatterInfluence`|[`ConnectApi.GlobalInfluence`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-chatter-influence.md)|User’s influence rank.|28.0|
|`email`|String|User's email address.|28.0|
|`followersCount`|Integer|Number of users following this user.|28.0|
|`followingCounts`|[`ConnectApi.FollowingCounts`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-followingcounts.md)|Information about items the user is following.|28.0|
|`groupCount`|Integer|Number of groups user is following.|28.0|
|`hasChatter`|Boolean|`true` if user has access to Chatter; `false` otherwise.|31.0|
|`isActive`|Boolean|`true` if user is active; `false` otherwise.|28.0|
|`managerId`|String|18-character ID of the user’s manager.|28.0|
|`managerName`|String|Locale-based concatenation of manager's first and last names.|28.0|
|`phoneNumbers`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.PhoneNumber`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-phone-num.md#connectapiphonenumber)>|Collection of user's phone numbers.|28.0|
|`thanksReceived`|Integer|The number of times the user has been thanked.|29.0|
|`username`|String|Username of the user, such as _Admin@mycompany.com_.|28.0|

**See Also**  


-   [ConnectApi.UserPage](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-user-page.md)
-   [ConnectApi.UserProfile](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-user-profile.md)

