---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5b0b61eeb9edf471d8f08fe63d129db75104f5449e32dadb8482ce8b3acf098
title: Survey Description Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/requests/connect-requests-survey-description-input.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect-requests-survey-description-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ef66bafa678ba592422207ebb50b07d5f13ce1f95cdbe509f9787c18676cc6b
products:
  - Feedback Management
---

# Survey Description Input

Input representation of the details of the survey recipient and their engagement context, and the language, related records, and invitation settings of the survey.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`invitationSettings`|[Survey Invitation Settings Input](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/connect-requests-survey-invitation-settings-input.md)|Invitation settings of the survey. The Invitation ID API doesn’t require the invitation configuration settings to be passed with the Survey Invitations.|Required|56.0|
|`languageCode`|String|Code of the language in which the survey is created.|Optional|56.0|
|`recipient​Engagement​Context`|Map\<String, String>|Engagement context settings for a recipient of the survey.|Optional|56.0|
|`relatedRecordIds`|String[]|IDs of the records that are related to the survey.|Optional|56.0|
|`shouldLoad​PartiallyCmpl​Survey`|Boolean|Indicates whether to load partially completed surveys when a partially completed survey is selected (`true`), or to start a new survey (`false`). The default value is `false`.|Optional|63.0|
|`staticMergeFields`|Map\<String, String>|Map of static merge field values.|Optional|56.0|

