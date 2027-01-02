---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b8b8ac523b73058095582d9470269b1a17487cbbc8646d00265d63f0faa3dd1
title: ConnectApi.Features
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-features.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-features.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2bbc4d3b7ce15f0dbb0cab765b7316b73774a86f94ad4617867420b60378acb
products:
  - Salesforce Platform
---

# ConnectApi.Features

Features available to the context user in the org.

|Property|Type|Description|Available Version|
|--------|----|-----------|-----------------|
|`activityReminder​Notifications​Enabled`|Boolean|Reserved for future use.Specifies whether task reminder notifications are enabled.|37.0|
|`chatter`|Boolean|Specifies whether Chatter is enabled.|28.0|
|`chatterActivity`|Boolean|Specifies whether user details include information about Chatter activity.|28.0|
|`chatterAnswers`|Boolean|Specifies whether Chatter Answers is enabled. With the Spring ’18 release, Salesforce no longer supports Chatter Answers. Users of Chatter Answers can post, answer, comment, or view existing Chatter Answers data, but support and updates are scheduled to end. We recommend transitioning to Chatter Questions. For more information, see [End of Support for Chatter Answers in Spring ’18](https://help.salesforce.com/apex/HTViewSolution?urlname=Chatter-Answers-to-Retire-in-Spring-18).|29.0|
|`chatter​GlobalInfluence`|Boolean|Specifies whether user details include global Chatter activity.|28.0|
|`chatterGroup​Records`|Boolean|Specifies whether Chatter groups can have records associated with them.|30.0|
|`chatterGroup​RecordSharing`|Boolean|Specifies whether Chatter records are implicitly shared among group members when records are added to groups.|30.0|
|`chatter​Messages`|Boolean|Specifies whether Chatter messages are enabled.|28.0|
|`chatter​Topics`|Boolean|Specifies whether topics are enabled.|28.0|
|`communities​Enabled`|Boolean|Specifies whether digital experiences is enabled.|31.0|
|`community​​Moderation`|Boolean|Specifies whether moderation is enabled.|29.0|
|`community​​Reputation`|Boolean|Specifies whether reputation is enabled.|32.0|
|`custom​Fiscal​Calendar​Enabled`|Boolean|Specifies whether custom fiscal calendar is enabled.|63.0|
|`dashboard​​Component​Snapshots`|Boolean|Specifies whether the user can post dashboard component snapshots.|28.0|
|`default​Currency​IsoCode`|String|ISO code of the default currency. Applicable only when `multiCurrency` is `false`.|28.0|
|`default​Locale`|String|Specifies the Default locale.|63.0|
|`einstein​VoiceEnabled`|Boolean|Reserved for future use.|46.0|
|`einstein​VoiceInPilot​Enabled`|Boolean|Reserved for future use.|46.0|
|`einstein​VoiceLogging​Enabled`|Boolean|Reserved for future use.|46.0|
|`einstein​VoiceProviderId`|Integer|Reserved for future use.|46.0|
|`favorites​Enabled`|Boolean|Specifies whether favorites in Lightning are enabled.|41.0|
|`feedPolling`|Boolean|Reserved for future use.|28.0|
|`feedStream​Enabled`|Boolean|Specifies whether Chatter feed streams are enabled.|39.0|
|`files`|Boolean|Specifies whether files can act as resources for Connect REST API.|28.0|
|`filesOnComments`|Boolean|Specifies whether files can be attached to comments.|28.0|
|`fiscal​Year​Start​Month`|Integer|Specifies the number that corresponds to the month that starts the fiscal year for the org. For example, if the org's fiscal year starts in February, the value is 2.|63.0|
|`forecasting3​Aggregated​Enabled`|Boolean|Specifies whether aggregated forecasting is enabled for mobile clients.|38.0|
|`forecasting​Enabled`|Boolean|Specifies whether forecasting is enabled.|38.0|
|`forecasting​PeriodRange`|Integer|Range of the forecasting period.|38.0|
|`forecasting​PeriodStart`|Integer|Start index for the forecasting period.|38.0|
|`forecasting​PeriodType`|[`ConnectApi.PeriodTypesEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiperiodtypesenum)|Time period used for forecasting. Values are:<ul><li>`Month`</li><li>`Quarter`</li><li>`Week`</li><li>`Year`</li></ul>|38.0|
|`groupsCanFollow`|Boolean|Reserved for future use.|28.0–29.0|
|`ideas`|Boolean|Specifies whether Ideas is enabled.|29.0|
|`liveAgent​HostName`|String|Live Agent host name configured for the org.|41.0|
|`managedTopics​Enabled`|Boolean|Specifies whether managed topics are enabled.|32.0|
|`maxEntity​Subscriptions​PerStream`|Integer|Specifies the maximum number of feed-enabled entities that can be subscribed to in a Chatter stream.|39.0|
|`maxFiles​PerFeedItem`|Integer|Specifies the maximum number of files that can be added to a feed item.|36.0|
|`maxStreams​PerPerson`|Integer|Specifies the maximum number of Chatter streams that a user can have.|39.0|
|`mobile​Notifications​Enabled`|Boolean|Reserved for future use.Specifies whether notifications for mobile clients are enabled.|29.0|
|`multiCurrency`|Boolean|Specifies whether the org uses multiple currencies (`true`) or not (`false`). When `false`, the `defaultCurrencyIsoCode` indicates the ISO code of the default currency.|28.0|
|`offlineEdit​Enabled`|Boolean|Specifies whether the offline object permissions are enabled for Salesforce for Android and Salesforce for iOS mobile clients.|37.0|
|`publisherActions`|Boolean|Specifies whether actions in the publisher are enabled.|28.0|
|`storeData​OnDevices​Enabled`|Boolean|Specifies whether the Salesforce for Android and Salesforce for iOS can use secure, persistent storage on mobile devices to cache data.|30.0|
|`thanksAllowed`|Boolean|Reserved for future use.|28.0|
|`trendingTopics`|Boolean|Specifies whether trending topics are enabled.|28.0|
|`userNav​ItemsEnabled`|Boolean|Specifies whether users can customize the navigation bar in Lightning.|41.0|
|`uses​Start​Date​As​Fiscal​Year​Name`|Boolean|Specifies whether the calendar year when the fiscal year begins is referred to as the year of the company's fiscal year. For example, if the fiscal year begins in November 2025, but is referred to as fiscal year 2026, the value is `false`.|63.0|
|`viralInvites​Allowed`|Boolean|Specifies whether existing Chatter users can invite people in their company to use Chatter.|28.0|
|`wave`|Boolean|Specifies whether CRM Analytics is enabled.|36.0|

**See Also**  


-   [getSettings()](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-organization-static-methods.md#getsettings)
-   [ConnectApi.OrganizationSettings](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-organization.md)

