---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d0d3ecbf80501c3fa043614937b3b3a58d1cefdd92057030ab005be93ffe9ba
title: LightningOnboardingConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-lightningonboardingconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-lightningonboardingconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8eb9a3b05cd49e0bb79abb28fdec4e921ce7bc14ca6289a8db6dd0cec9f834e7
products:
  - Salesforce Platform
---
# LightningOnboardingConfig

Represents the feedback provided when users switch from Lightning Experience to Salesforce Classic. Admins can customize the question, how frequently the form appears, and where the feedback is stored in Chatter from the Adoption Assistance page in Lightning Experience Setup.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

LightningOnboardingConfig components have the suffix `.lightningOnboardingConfig` and are stored in the `LightningOnboardingConfigs` folder.

## Version

Introduced in API version 49.0.

## Special Access Rules

See [Switch to Salesforce Classic Feedback Form](https://help.salesforce.com/articleView?id=lex_encourage_work_feedback.htm) in Salesforce Help for details.

## Fields

### collaborationGroup

- **Type:** string
- **Required:** Yes
- **Description:** Required. The ID of the Chatter Group where the user feedback is posted.

### customQuestion

- **Type:** string
- **Required:** No
- **Description:** Text of the custom question added by the admin. Maximum of 1,000 characters.

### feedbackFormDaysFrequency

- **Type:** int
- **Required:** Yes
- **Description:** Required. The number of days between showing the feedback form when a user switches between Lightning Experience and Salesforce Classic. A value of `0` indicates that the form is shown for every switch. Maximum of 30.

### isCustom

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates if a feedback form includes a custom question ( `true`) or not (`false`).

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label of the in-app guidance. Maximum of 80 characters.

### promptDelayTime

- **Type:** int
- **Required:** Yes
- **Description:** Required. Indicates the amount of time, in seconds, to delay between instances of all in-app content, both custom content created by org and standard content created by Salesforce. Minimum of 0 hours and 0 minutes. Maximum of 99 hours and 59 minutes.

### sendFeedbackToSalesforce

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates if the user feedback can be shared with Salesforce (`true`) or not (`false`). Even if the feedback isn’t shared with Salesforce, the feedback is shared in the Chatter Group chosen when customizing the feedback form. The default is `false`.

## Declarative Metadata Sample Definition

The following is an example of a LightningOnboardingConfig component.

```
<?xml version="1.0" encoding="UTF-8"?>
<LightningOnboardingConfig xmlns="http://soap.sforce.com/2006/04/metadata">
    <collaborationGroup>{Org ID}</collaborationGroup>
    <customQuestion>Please take a minute to tell us why you’re switching.</customQuestion>
    <feedbackFormDaysFrequency>0</feedbackFormDaysFrequency>
    <isCustom>true</isCustom>
    <masterLabel>Feedback Form</masterLabel>
    <promptDelayTime>3600</promptDelayTime>
    <sendFeedbackToSalesforce>true</sendFeedbackToSalesforce>
</LightningOnboardingConfig>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

