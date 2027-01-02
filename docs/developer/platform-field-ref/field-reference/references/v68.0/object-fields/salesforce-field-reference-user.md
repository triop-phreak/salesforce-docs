---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5fad659b0bc95f5c495e23ea75bb52d9241ba697f091e7cf6f294257c4b3e60c
title: User
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-user.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-user.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d08e066e98f751266f276b8a5e56b80567f665e09acee7776c47ca8ead394af1
products:
  - Salesforce Platform
---

# User

Represents a user in your organization.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [User](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_user.htm) in the *Consumer Goods Cloud Developer Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AboutMe`|About Me|textarea| |1000| | |
|`AccountId`|Account ID|reference| |18| | |
|`Address`|Address|address| | | | |
|`Alias`|Alias|string| |8| | |
|`BadgeText`|User Photo badge text overlay|string| |80| | |
|`BannerPhotoUrl`|URL for banner photo|url| |1024| | |
|`CallCenterId`|Call Center ID|reference| |18| | |
|`City`|City|string| |40| | |
|`CommunityNickname`|Nickname|string| |40| | |
|`CompanyName`|Company Name|string| |80| | |
|`ContactId`|Contact ID|reference| |18| | |
|`Country`|Country|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DefaultCurrencyIsoCode`|Default Currency ISO Code|picklist| |3| | |
|`DefaultGroupNotificationFrequency`|Default Notification Frequency when Joining Groups|picklist| |40| | |
|`DelegatedApproverId`|Delegated Approver ID|reference| |18| | |
|`Department`|Department|string| |80| | |
|`DigestFrequency`|Chatter Email Highlights Frequency|picklist| |40| | |
|`Division`|Division|string| |80| | |
|`Email`|Email|email| |128| | |
|`EmailEncodingKey`|Email Encoding|picklist| |40| | |
|`EmailPreferencesAutoBcc`|AutoBcc|boolean| | | | |
|`EmailPreferencesAutoBccStayInTouch`|AutoBccStayInTouch|boolean| | | | |
|`EmailPreferencesStayInTouchReminder`|StayInTouchReminder|boolean| | | | |
|`EmployeeNumber`|Employee Number|string| |20| | |
|`EndDay`|End of Day|picklist| |40| | |
|`Extension`|Extension|phone| |40| | |
|`Fax`|Fax|phone| |40| | |
|`FederationIdentifier`|SAML Federation ID|string| |512| | |
|`FirstName`|First Name|string| |40| | |
|`ForecastEnabled`|Allow Forecasting|boolean| | | | |
|`FullPhotoUrl`|Url for full-sized Photo|url| |1024| | |
|`GeocodeAccuracy`|Geocode Accuracy|picklist| |40| | |
|`HasUserVerifiedEmail`|User Verified Email|boolean| | | | |
|`HasUserVerifiedPhone`|User Verified Mobile Number|boolean| | | | |
|`Id`|User ID|id| |18| | |
|`IndividualId`|Individual ID|reference| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsExtIndicatorVisible`|Show external indicator|boolean| | | | |
|`IsPartner`|Is Partner|boolean| | | | |
|`IsPortalEnabled`|Is Portal Enabled|boolean| | | | |
|`IsProfilePhotoActive`|Has Profile Photo|boolean| | | | |
|`LanguageLocaleKey`|Language|picklist| |40| | |
|`LastLoginDate`|Last Login|datetime| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastName`|Last Name|string| |80| | |
|`LastPasswordChangeDate`|Last Password Change or Reset|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Latitude`|Latitude|double| | |18|15|
|`LocaleSidKey`|Locale|picklist| |40| | |
|`Longitude`|Longitude|double| | |18|15|
|`ManagerId`|Manager ID|reference| |18| | |
|`MediumBannerPhotoUrl`|URL for Android banner photo|url| |1024| | |
|`MediumPhotoUrl`|URL for medium profile photo|url| |1024| | |
|`MobilePhone`|Mobile|phone| |40| | |
|`Name`|Full Name|string| |121| | |
|`NumberOfFailedLogins`|Failed Login Attempts|int|9| | | |
|`OfflinePdaTrialExpirationDate`|Sales Anywhere Trial Expiration Date|datetime| | | | |
|`OfflineTrialExpirationDate`|Offline Edition Trial Expiration Date|datetime| | | | |
|`OutOfOfficeMessage`|Out of office message|string| |40| | |
|`PasswordExpirationDate`|Password Expiration Date|datetime| | | | |
|`Phone`|Phone|phone| |40| | |
|`PortalRole`|Portal Role Level|picklist| |40| | |
|`PostalCode`|Zip/Postal Code|string| |20| | |
|`ProfileId`|Profile ID|reference| |18| | |
|`ReceivesAdminInfoEmails`|Admin Info Emails|boolean| | | | |
|`ReceivesInfoEmails`|Info Emails|boolean| | | | |
|`SenderEmail`|Email Sender Address|email| |80| | |
|`SenderName`|Email Sender Name|string| |80| | |
|`Signature`|Email Signature|textarea| |1333| | |
|`SmallBannerPhotoUrl`|URL for IOS banner photo|url| |1024| | |
|`SmallPhotoUrl`|Photo|url| |1024| | |
|`StartDay`|Start of Day|picklist| |40| | |
|`State`|State/Province|string| |80| | |
|`StayInTouchNote`|Stay-in-Touch Email Note|string| |512| | |
|`StayInTouchSignature`|Stay-in-Touch Email Signature|textarea| |512| | |
|`StayInTouchSubject`|Stay-in-Touch Email Subject|string| |80| | |
|`Street`|Street|textarea| |255| | |
|`SuAccessExpirationDate`|SU Access Expiration Date|date| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TimeZoneSidKey`|Time Zone|picklist| |40| | |
|`Title`|Title|string| |80| | |
|`UserPermissionsAvantgoUser`|AvantGo User|boolean| | | | |
|`UserPermissionsCallCenterAutoLogin`|Auto-login To Call Center|boolean| | | | |
|`UserPermissionsInteractionUser`|Flow User|boolean| | | | |
|`UserPermissionsKnowledgeUser`|Knowledge User|boolean| | | | |
|`UserPermissionsLiveAgentUser`|Chat User|boolean| | | | |
|`UserPermissionsMarketingUser`|Marketing User|boolean| | | | |
|`UserPermissionsOfflineUser`|Offline User|boolean| | | | |
|`UserPermissionsSFContentUser`|Salesforce CRM Content User|boolean| | | | |
|`UserPermissionsSupportUser`|Service Cloud User|boolean| | | | |
|`UserPreferencesActionLauncherEinsteinGptConsent`|ActionLauncherEinsteinGptConsent|boolean| | | | |
|`UserPreferencesActivityRemindersPopup`|ActivityRemindersPopup|boolean| | | | |
|`UserPreferencesApexPagesDeveloperMode`|ApexPagesDeveloperMode|boolean| | | | |
|`UserPreferencesAssistiveActionsEnabledInActionLauncher`|AssistiveActionsEnabledInActionLauncher|boolean| | | | |
|`UserPreferencesBRELookupTableWelcomeMat`|BRELookupTableWelcomeMat|boolean| | | | |
|`UserPreferencesCacheDiagnostics`|CacheDiagnostics|boolean| | | | |
|`UserPreferencesContentEmailAsAndWhen`|ContentEmailAsAndWhen|boolean| | | | |
|`UserPreferencesContentNoEmail`|ContentNoEmail|boolean| | | | |
|`UserPreferencesCreateLEXAppsWTShown`|CreateLEXAppsWTShown|boolean| | | | |
|`UserPreferencesDisCommentAfterLikeEmail`|DisCommentAfterLikeEmail|boolean| | | | |
|`UserPreferencesDisMentionsCommentEmail`|DisMentionsCommentEmail|boolean| | | | |
|`UserPreferencesDisProfPostCommentEmail`|DisProfPostCommentEmail|boolean| | | | |
|`UserPreferencesDisableAllFeedsEmail`|DisableAllFeedsEmail|boolean| | | | |
|`UserPreferencesDisableBookmarkEmail`|DisableBookmarkEmail|boolean| | | | |
|`UserPreferencesDisableChangeCommentEmail`|DisableChangeCommentEmail|boolean| | | | |
|`UserPreferencesDisableEndorsementEmail`|DisableEndorsementEmail|boolean| | | | |
|`UserPreferencesDisableFileShareNotificationsForApi`|DisableFileShareNotificationsForApi|boolean| | | | |
|`UserPreferencesDisableFollowersEmail`|DisableFollowersEmail|boolean| | | | |
|`UserPreferencesDisableLaterCommentEmail`|DisableLaterCommentEmail|boolean| | | | |
|`UserPreferencesDisableLikeEmail`|DisableLikeEmail|boolean| | | | |
|`UserPreferencesDisableMentionsPostEmail`|DisableMentionsPostEmail|boolean| | | | |
|`UserPreferencesDisableMessageEmail`|DisableMessageEmail|boolean| | | | |
|`UserPreferencesDisableProfilePostEmail`|DisableProfilePostEmail|boolean| | | | |
|`UserPreferencesDisableSharePostEmail`|DisableSharePostEmail|boolean| | | | |
|`UserPreferencesDismissPersonalSpaceLegalMessage`|DismissPersonalSpaceLegalMessage|boolean| | | | |
|`UserPreferencesDismissRecordChannelsSuggestedObjects`|DismissRecordChannelsSuggestedObjects|boolean| | | | |
|`UserPreferencesDismissReuseUpdateReminderModal`|DismissReuseUpdateReminderModal|boolean| | | | |
|`UserPreferencesEmailSummarizationGptConsent`|EmailSummarizationGptConsent|boolean| | | | |
|`UserPreferencesEnableAutoSubForFeeds`|EnableAutoSubForFeeds|boolean| | | | |
|`UserPreferencesEnableLwrLexPilot`|EnableLwrLexPilot|boolean| | | | |
|`UserPreferencesEventRemindersCheckboxDefault`|EventRemindersCheckboxDefault|boolean| | | | |
|`UserPreferencesExcludeMailAppAttachments`|ExcludeMailAppAttachments|boolean| | | | |
|`UserPreferencesFavoritesShowTopFavorites`|FavoritesShowTopFavorites|boolean| | | | |
|`UserPreferencesFavoritesWTShown`|FavoritesWTShown|boolean| | | | |
|`UserPreferencesGenAISummarizationUserConsent`|GenAISummarizationUserConsent|boolean| | | | |
|`UserPreferencesGlobalNavBarWTShown`|GlobalNavBarWTShown|boolean| | | | |
|`UserPreferencesGlobalNavGridMenuWTShown`|GlobalNavGridMenuWTShown|boolean| | | | |
|`UserPreferencesHasCelebrationBadge`|HasCelebrationBadge|boolean| | | | |
|`UserPreferencesHasSentWarningEmail`|HasSentWarningEmail|boolean| | | | |
|`UserPreferencesHasSentWarningEmail238`|HasSentWarningEmail238|boolean| | | | |
|`UserPreferencesHasSentWarningEmail240`|HasSentWarningEmail240|boolean| | | | |
|`UserPreferencesHideBiggerPhotoCallout`|HideBiggerPhotoCallout|boolean| | | | |
|`UserPreferencesHideBrowseProductRedirectConfirmation`|HideBrowseProductRedirectConfirmation|boolean| | | | |
|`UserPreferencesHideCSNDesktopTask`|HideCSNDesktopTask|boolean| | | | |
|`UserPreferencesHideCSNGetChatterMobileTask`|HideCSNGetChatterMobileTask|boolean| | | | |
|`UserPreferencesHideChatterOnboardingSplash`|HideChatterOnboardingSplash|boolean| | | | |
|`UserPreferencesHideEndUserOnboardingAssistantModal`|HideEndUserOnboardingAssistantModal|boolean| | | | |
|`UserPreferencesHideLightningMigrationModal`|HideLightningMigrationModal|boolean| | | | |
|`UserPreferencesHideManagedEcaMobilePubModal`|HideManagedEcaMobilePubModal|boolean| | | | |
|`UserPreferencesHideOnlineSalesAppTabVisibilityRequirementsModal`|HideOnlineSalesAppTabVisibilityRequirementsModal|boolean| | | | |
|`UserPreferencesHideOnlineSalesAppWelcomeMat`|HideOnlineSalesAppWelcomeMat|boolean| | | | |
|`UserPreferencesHideS1BrowserUI`|HideS1BrowserUI|boolean| | | | |
|`UserPreferencesHideSecondChatterOnboardingSplash`|HideSecondChatterOnboardingSplash|boolean| | | | |
|`UserPreferencesHideSfxWelcomeMat`|HideSfxWelcomeMat|boolean| | | | |
|`UserPreferencesLightningExperiencePreferred`|LightningExperiencePreferred|boolean| | | | |
|`UserPreferencesLiveAgentMiawSetupDeflection`|LiveAgentMiawSetupDeflection|boolean| | | | |
|`UserPreferencesNativeEmailClient`|NativeEmailClient|boolean| | | | |
|`UserPreferencesNewLightningReportRunPageEnabled`|NewLightningReportRunPageEnabled|boolean| | | | |
|`UserPreferencesOverrideDefaultPageContext`|OverrideDefaultPageContext|boolean| | | | |
|`UserPreferencesPathAssistantCollapsed`|PathAssistantCollapsed|boolean| | | | |
|`UserPreferencesPreviewCustomTheme`|PreviewCustomTheme|boolean| | | | |
|`UserPreferencesPreviewLightning`|PreviewLightning|boolean| | | | |
|`UserPreferencesReceiveNoNotificationsAsApprover`|ReceiveNoNotificationsAsApprover|boolean| | | | |
|`UserPreferencesReceiveNotificationsAsDelegatedApprover`|ReceiveNotificationsAsDelegatedApprover|boolean| | | | |
|`UserPreferencesRecordHomeReservedWTShown`|RecordHomeReservedWTShown|boolean| | | | |
|`UserPreferencesRecordHomeSectionCollapseWTShown`|RecordHomeSectionCollapseWTShown|boolean| | | | |
|`UserPreferencesReminderSoundOff`|ReminderSoundOff|boolean| | | | |
|`UserPreferencesReverseOpenActivitiesView`|ReverseOpenActivitiesView|boolean| | | | |
|`UserPreferencesSRHOverrideActivities`|SRHOverrideActivities|boolean| | | | |
|`UserPreferencesSendListEmailThroughExternalService`|SendListEmailThroughExternalService|boolean| | | | |
|`UserPreferencesShowCityToExternalUsers`|ShowCityToExternalUsers|boolean| | | | |
|`UserPreferencesShowCityToGuestUsers`|ShowCityToGuestUsers|boolean| | | | |
|`UserPreferencesShowCountryToExternalUsers`|ShowCountryToExternalUsers|boolean| | | | |
|`UserPreferencesShowCountryToGuestUsers`|ShowCountryToGuestUsers|boolean| | | | |
|`UserPreferencesShowEmailToExternalUsers`|ShowEmailToExternalUsers|boolean| | | | |
|`UserPreferencesShowEmailToGuestUsers`|ShowEmailToGuestUsers|boolean| | | | |
|`UserPreferencesShowFaxToExternalUsers`|ShowFaxToExternalUsers|boolean| | | | |
|`UserPreferencesShowFaxToGuestUsers`|ShowFaxToGuestUsers|boolean| | | | |
|`UserPreferencesShowForecastingChangeSignals`|ShowForecastingChangeSignals|boolean| | | | |
|`UserPreferencesShowForecastingRoundedAmounts`|ShowForecastingRoundedAmounts|boolean| | | | |
|`UserPreferencesShowManagerToExternalUsers`|ShowManagerToExternalUsers|boolean| | | | |
|`UserPreferencesShowManagerToGuestUsers`|ShowManagerToGuestUsers|boolean| | | | |
|`UserPreferencesShowMobilePhoneToExternalUsers`|ShowMobilePhoneToExternalUsers|boolean| | | | |
|`UserPreferencesShowMobilePhoneToGuestUsers`|ShowMobilePhoneToGuestUsers|boolean| | | | |
|`UserPreferencesShowPostalCodeToExternalUsers`|ShowPostalCodeToExternalUsers|boolean| | | | |
|`UserPreferencesShowPostalCodeToGuestUsers`|ShowPostalCodeToGuestUsers|boolean| | | | |
|`UserPreferencesShowProfilePicToGuestUsers`|ShowProfilePicToGuestUsers|boolean| | | | |
|`UserPreferencesShowStateToExternalUsers`|ShowStateToExternalUsers|boolean| | | | |
|`UserPreferencesShowStateToGuestUsers`|ShowStateToGuestUsers|boolean| | | | |
|`UserPreferencesShowStreetAddressToExternalUsers`|ShowStreetAddressToExternalUsers|boolean| | | | |
|`UserPreferencesShowStreetAddressToGuestUsers`|ShowStreetAddressToGuestUsers|boolean| | | | |
|`UserPreferencesShowTerritoryTimeZoneShifts`|ShowTerritoryTimeZoneShifts|boolean| | | | |
|`UserPreferencesShowTitleToExternalUsers`|ShowTitleToExternalUsers|boolean| | | | |
|`UserPreferencesShowTitleToGuestUsers`|ShowTitleToGuestUsers|boolean| | | | |
|`UserPreferencesShowWorkPhoneToExternalUsers`|ShowWorkPhoneToExternalUsers|boolean| | | | |
|`UserPreferencesShowWorkPhoneToGuestUsers`|ShowWorkPhoneToGuestUsers|boolean| | | | |
|`UserPreferencesSortFeedByComment`|SortFeedByComment|boolean| | | | |
|`UserPreferencesSuppressEventSFXReminders`|SuppressEventSFXReminders|boolean| | | | |
|`UserPreferencesSuppressTaskSFXReminders`|SuppressTaskSFXReminders|boolean| | | | |
|`UserPreferencesTaskRemindersCheckboxDefault`|TaskRemindersCheckboxDefault|boolean| | | | |
|`UserPreferencesUseSalesforceMailerForLexEmail`|UseSalesforceMailerForLexEmail|boolean| | | | |
|`UserPreferencesUserDebugModePref`|UserDebugModePref|boolean| | | | |
|`UserRoleId`|Role ID|reference| |18| | |
|`UserType`|User Type|picklist| |40| | |
|`Username`|Username|string| |80| | |

## UserFeed

Feed tracking for User.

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

## UserHistory

History for tracked fields of User.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|User History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`UserId`|User ID|reference| |18| | |

## UserShare

Represents a sharing entry on a user record. This object is available in API version 26.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UserShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_usershare.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Id`|User Share ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserAccessLevel`|User Access Level|picklist| |40| | |
|`UserId`|User ID|reference| |18| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

