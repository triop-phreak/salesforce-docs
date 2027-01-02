---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 542bec60f19f7c99d219a48d83b9a207829ef8fc76233d7eba95b75fce2fa955
title: Survey Invitation Settings Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/requests/connect-requests-survey-invitation-settings-input.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect-requests-survey-invitation-settings-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93900d0b982c559d201dc0c1c07d25e4da34c9f201ca2deb55b4f2e857410127
products:
  - Feedback Management
---

# Survey Invitation Settings Input

Input representation of the settings of the survey invitation that define the participants who can respond to the survey, its expiration, and other related configurations.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`allowGuest​UserResponse`|Boolean|Indicates whether a guest user can respond to the survey (`true`) or not (`false`).|Required|56.0|
|`allowParticipants​AccessTheirResponse`|Boolean|Indicates whether participants with Salesforce accounts can access their responses (`true`) or not (`false`).|Required|56.0|
|`collectAnonymous​Response`|Boolean|Indicates whether participants can take the survey without revealing their name or other identifying information (`true`) or not (`false`).|Required|56.0|
|`communityId`|String|The ID of the Experience Cloud site related to the survey.|Optional|56.0|
|`invitation​ExpirationDate`|String|The date when the survey invitation expires.|Optional|56.0|
|`invitationOwner`|String|The ID of the survey invitation's owner. The default value is the ID of the user running the API request.|Optional|56.0|
|`recipientId`|String|The ID of the survey recipient.|Optional|56.0|

