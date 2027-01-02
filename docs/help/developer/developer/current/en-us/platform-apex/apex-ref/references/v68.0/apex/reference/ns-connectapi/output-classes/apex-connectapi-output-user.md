---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7110ffd0cb476bcd2395761ec1714dbdcbfff1accf5b62503abe420f2f74bb86
title: ConnectApi.User
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-user.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a44cf054235c8196585b301a45696be3678826fe102e7383a4fa7b81b3340062
products:
  - Salesforce Platform
---

# ConnectApi.User

User.

This class is abstract.

Subclass of [ConnectApi.ActionWithId](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-actorwithidoutput.md).

Superclass of:

-   [ConnectApi.UserDetail](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-detail.md)
-   [ConnectApi.UserSummary](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-summary.md)

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`additional​Label`|String|If one exists, an extra label for the user, for example, “Customer,” “Partner,” or “Acme Corporation.”|30.0|
|`communityNickname`|String|User’s nickname in the site.|32.0|
|`companyName`|String|Name of the company.<br/>If your Experience Cloud site allows access without logging in, the value is `null` for guest users.|28.0|
|`displayName`|String|User’s name that is displayed in the site. If nicknames are enabled, the nickname is displayed. If nicknames aren’t enabled, the full name is displayed.|32.0|
|`firstName`|String|User's first name. In version 39.0 and later, if nicknames are enabled, `firstName` is `null`.|28.0|
|`isChatterGuest`|Boolean|`true` if user is a Chatter customer; `false` otherwise.|28.0|
|`isInThisCommunity`|Boolean|`true` if user is in the same site as the context user; `false` otherwise.|28.0|
|`lastName`|String|User's last name. In version 39.0 and later, if nicknames are enabled, `lastName` is `null`.|28.0|
|`outOfOffice`|[`ConnectApi.OutOfOffice`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-out-of-office.md)|If one exists, extra out-of-office message for the user.|40.0|
|`photo`|[`ConnectApi.Photo`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-photo.md)|Information about the user's photos.|28.0|
|`reputation`|[`ConnectApi.Reputation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-reputation.md)|Reputation of the user.|32.0|
|`stamps`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.Stamp`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-stamp.md)>|Collection of the user’s stamps.<br/>In version 44.0 and later, use SOQL to get a user’s stamps.|39.0–43.0|
|`title`|String|User’s title.<br/>If your Experience Cloud site allows access without logging in, the value is `null` for guest users.|28.0|
|`userType`|`ConnectApi.​UserType` Enum|Type of user.<ul><li>`ChatterGuest`—User is an external user in a private group.</li><li>`ChatterOnly`—User is a Chatter Free customer.</li><li>`Guest`—User is unauthenticated.</li><li>`Internal`—User is a standard org member.</li><li>`Portal`—User is an external user in an Experience Cloud site.</li><li>`System`—User is Chatter Expert or a system user.</li><li>`Undefined`—User is a user type that is a custom object.</li></ul>|28.0|

**See Also**  


-   [ConnectApi.RecommendationAudience](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-recommendation-audience.md)

