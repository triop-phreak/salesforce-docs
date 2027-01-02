---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1b10a73549a7cb541fa2fb151bd69cec95d9519b85dfba76e4fc8b305fce3a4
title: ConnectApi.BaseManagedSocialAccount
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-social-account-base-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-social-account-base-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87eee8af88eafd28f32ca75d557ede915629a667fd01fd00bfe12e98162851fa
products:
  - Salesforce Platform
---

# ConnectApi.BaseManagedSocialAccount

Base information describing a managed social account or fan page of a social network.

This class is abstract.

Superclass of [ConnectApi.ManagedSocialAccount](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-social-account-output.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`defaultResponse​AccountId`|String|Default response account to use when replying to posts sent to this account.|44.0|
|`displayName`|String|Real name (or user name if real name not available) for this account on the social network.|44.0|
|`externalPictureUrl`|String|URL to the account's avatar image.|44.0|
|`id`|String|Internal SFDC ID for this managed social account.|44.0|
|`label`|String|Label for the social account.|44.0|
|`profileUrl`|String|URL to the account's profile.|44.0|
|`socialNetwork`|[`ConnectApi.​SocialNetworkProvider`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapisocialnetworkprovider)|Social network that this account belongs to. Values are:<ul><li>`Facebook`</li><li>`GooglePlus`</li><li>`Instagram`</li><li>`InstagramBusiness`</li><li>`KakaoTalk`</li><li>`Kik`</li><li>`Line`</li><li>`LinkedIn`</li><li>`Messenger`</li><li>`Other`</li><li>`Pinterest`</li><li>`QQ`</li><li>`Rypple`</li><li>`SinaWeibo`</li><li>`SMS`</li><li>`Snapchat`</li><li>`Telegram`</li><li>`Twitter`</li><li>`VKontakte`</li><li>`WeChat`</li><li>`WhatsApp`</li><li>`YouTube`</li></ul>|44.0|
|`uniqueName`|String|Unique name used for distinguishing same name fan pages; acts like a user name for a fan page.|44.0|
|`username`|String|Unique user name or handle for this account on the social network.|44.0|

