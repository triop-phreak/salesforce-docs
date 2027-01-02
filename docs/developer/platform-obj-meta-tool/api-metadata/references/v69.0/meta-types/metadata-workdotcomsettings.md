---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 001a008494400c02f0314e3c1bc8e33d068b78b2fce18cf00198c126e7783795
title: WorkDotComSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-workdotcomsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-workdotcomsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ddf10a91de93ce60beaaed8a9d13febcd8200e8775c0aa82a92c83df8e3859d
products:
  - Salesforce Platform
---
# WorkDotComSettings

Represents WorkDotCom settings.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Version

Introduced in API version 31.0.

## File Suffix and Directory Location

WorkDotComSettings components are stored in the **settings** directory. Files use the **.settings** file extension.

## Fields

### enableCoachingManagerGroupAccess

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Coaching Manager Group Access is available to users `(true)`or not `(false)`. Default value is `true`.

Deprecated.

### enableGoalManagerGroupAccess

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Goal Manager Group Access is available to users `(true)`or not `(false)`. Default value is `true`.

Deprecated.

### enableProfileSkills

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Profile Skills is available to users `(true)`or not `(false)`. Default value is `true`.

### enableProfileSkillsAddFeedPost

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Add Skills as Feed Posts is available to users `(true)`or not `(false)`. Default value is `true`.

### enableProfileSkillsAutoSuggest

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Profile Skills Auto Suggest is available to users `(true)`or not `(false)`. Default value is `true`.

### enableProfileSkillsUsePlatform

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Profile Skills Use Platform is available to users `(true)`or not `(false)`. Default value is `true`.

### enableWorkBadgeDefRestrictPref

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Badge Definition Restriction is available to users `(true)`or not `(false)`. Default value is `true`.

Deprecated.

### enableWorkCalibration

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Calibration is available to users `(true)`or not `(false)`. Default value is `false`.

Deprecated.

### enableWorkCanvasPref

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Canvas is available to users `(true)`or not `(false)`. Default value is `true`.

Deprecated.

### enableWorkCertification

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Certification is available to users `(true)`or not `(false)`. Default value is `true`.

Deprecated.

### enableWorkCertificationNotification

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Certification Notification is available to users `(true)`or not `(false)`. Default value is `false`.

Deprecated.

### enableWorkRewardsPref

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Rewards is available to users `(true)`or not `(false)`. Default value is `true`.

Deprecated.

### enableWorkThanksPref

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Thanks is available to users `(true)` or not `(false)`. Default value is `true`.

### enableWorkUseObjectivesForGoals

- **Type:** boolean
- **Required:** No

## Declarative Metadata Sample Definition

The following is an example of a WorkDotComSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<WorkDotComSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableCoachingManagerGroupAccess>true</enableCoachingManagerGroupAccess>
    <enableGoalManagerGroupAccess>true</enableGoalManagerGroupAccess>
    <enableProfileSkills>true</enableProfileSkills>
    <enableProfileSkillsAddFeedPost>true</enableProfileSkillsAddFeedPost>
    <enableProfileSkillsAutoSuggest>true</enableProfileSkillsAutoSuggest>
    <enableProfileSkillsUsePlatform>true</enableProfileSkillsUsePlatform>
    <enableWorkBadgeDefRestrictPref>true</enableWorkBadgeDefRestrictPref>
    <enableWorkCalibration>true</enableWorkCalibration>
    <enableWorkCanvasPref>true</enableWorkCanvasPref>
    <enableWorkCertification>true</enableWorkCertification>
    <enableWorkCertificationNotification>true</enableWorkCertificationNotification>
    <enableWorkRewardsPref>true</enableWorkRewardsPref>
    <enableWorkThanksPref>true</enableWorkThanksPref>
    </WorkDotComSettings>
```

