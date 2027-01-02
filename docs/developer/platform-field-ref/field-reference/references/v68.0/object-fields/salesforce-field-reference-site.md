---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b837afaa6cb850344a0583ad482d1775f6b36f5531805c37b3a6edccde9abbcd
title: Site
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-site.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-site.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d20f8f998afa230327c2f206a0b69378db54eb35db2290bb1626260269423a4b
products:
  - Salesforce Platform
---

# Site

Represents a public website that is integrated with an org. This object is available in API version 16.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Site](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_site.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdminId`|User ID|reference| |18| | |
|`AnalyticsTrackingCode`|Analytics Tracking Code|string| |40| | |
|`ArchiveStatus`|Archived Status|picklist| |40| | |
|`ArchivedById`|User ID|reference| |18| | |
|`ArchivedDate`|Archived Date|datetime| | | | |
|`ClickjackProtectionLevel`|Clickjack Protection Level|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DailyBandwidthLimit`|Daily Bandwidth Limit (MB)|int|9| | | |
|`DailyBandwidthUsed`|Daily Bandwidth Used|int|9| | | |
|`DailyRequestTimeLimit`|Daily Request Time Limit (min)|int|9| | | |
|`DailyRequestTimeUsed`|Daily Request Time Used|int|9| | | |
|`Description`|Site Description|textarea| |1000| | |
|`GuestRecordDefaultOwnerId`|User ID|reference| |18| | |
|`GuestUserId`|User ID|reference| |18| | |
|`Id`|Site ID|id| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Site Label|string| |255| | |
|`MonthlyPageViewsEntitlement`|Monthly Page Views Allowed|int|9| | | |
|`Name`|Site Name|string| |80| | |
|`OptionsAllowGuestPaymentsApi`|Guest Access to the Payments API|boolean| | | | |
|`OptionsAllowGuestSupportApi`|Guest Access to the Support API|boolean| | | | |
|`OptionsAllowHomePage`|Enable Standard Home Page|boolean| | | | |
|`OptionsAllowInvitationsAPI`|Allow Invitation APIs for Guest Users|boolean| | | | |
|`OptionsAllowStandardAnswersPages`|Enable Standard Answers Pages|boolean| | | | |
|`OptionsAllowStandardIdeasPages`|Enable Standard Ideas Pages|boolean| | | | |
|`OptionsAllowStandardLookups`|Enable Standard Search Pages|boolean| | | | |
|`OptionsAllowStandardPortalPages`|Allow Access to Standard Salesforce Pages|boolean| | | | |
|`OptionsAllowStandardSearch`|Enable Standard Lookup Pages|boolean| | | | |
|`OptionsBrowserXssProtection`|Enable Browser Cross Site Scripting Protection|boolean| | | | |
|`OptionsCachePublicVfPagesInProxies`|Cache public Visualforce pages|boolean| | | | |
|`OptionsContentSniffingProtection`|Enable Content Sniffing Protection|boolean| | | | |
|`OptionsCookieConsent`|Enforce Cookie Consent|boolean| | | | |
|`OptionsEnableFeeds`|Enable Feeds|boolean| | | | |
|`OptionsHasStoredPathPrefix`|HasStoredPathPrefix|boolean| | | | |
|`OptionsIsSiteConsentBannerIntegrationEnabled`|IsSiteConsentBannerIntegrationEnabled|boolean| | | | |
|`OptionsIsSiteConsentBannerIntegrationMigrated`|isSiteConsentBannerIntegrationMigrated|boolean| | | | |
|`OptionsIsSiteDataCloudIntegrationEnabled`|IsSiteDataCloudIntegrationEnabled|boolean| | | | |
|`OptionsIsSiteDataCloudIntegrationMigrated`|isSiteDataCloudIntegrationMigrated|boolean| | | | |
|`OptionsIsSiteGAIntegrationEnabled`|IsSiteGAIntegrationEnabled|boolean| | | | |
|`OptionsIsSiteGAIntegrationMigrated`|isSiteGAIntegrationMigrated|boolean| | | | |
|`OptionsIsSiteGAIntegrationMigratedV2`|isSiteGAIntegrationMigratedV2|boolean| | | | |
|`OptionsIsSiteGRecaptchaIntegrationEnabled`|IsSiteGRecaptchaIntegrationEnabled|boolean| | | | |
|`OptionsIsSlashSRemovedSite`|isSlashSRemovedSite|boolean| | | | |
|`OptionsRedirectToCustomDomain`|Redirect to custom domain|boolean| | | | |
|`OptionsReferrerPolicyOriginWhenCrossOrigin`|Referrer URL Protection|boolean| | | | |
|`OptionsRtlEnabled`|RtlEnabled|boolean| | | | |
|`OptionsUseGuestUserLanguage`|Use the guest user’s language for unauthenticated users|boolean| | | | |
|`SiteType`|Site Type|picklist| |40| | |
|`Status`|Site Status|picklist| |40| | |
|`Subdomain`|Site Subdomain Prefix|string| |80| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UrlPathPrefix`|Default Web Address|string| |40| | |

## SiteFeed

Feed tracking for Site.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Feed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BestCommentId`|Best Comment ID|reference| |18| | |
|`Body`|Body|textarea| |10000| | |
|`CommentCount`|Comment Count|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Feed Item ID|id| |18| | |
|`InsertedById`|InsertedBy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRichText`|Is Rich Text|boolean| | | | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LikeCount`|Like Count|int|9| | | |
|`LinkUrl`|Link URL|url| |1000| | |
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

## SiteHistory

Represents the history of changes to the values in the fields of a site. This object is generally available in API version 18.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SiteHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_sitehistory.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Custom Site ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`SiteId`|Site ID|reference| |18| | |

