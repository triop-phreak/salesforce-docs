---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35331bf8fd27b1ef7f8e2ec20f20e1e52516d66c9a2b27ee1fb0a7aca38119e8
title: UserEngagementSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-userengagementsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-userengagementsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 276dd25fd9754b482cabbf4fcd5d725311336334b7e76fc7681b29ac9d407de8
products:
  - Salesforce Platform
---
# UserEngagementSettings

Represents the metadata associated with various feature settings around Lightning Experience transition and adoption, user engagement and adoption assistance, and adoption apps.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

UserEngagementSettings components have the suffix `.settings` and are stored in the `settings` folder.

## Version

Prompt components are available in API version 47.0 and later.

## Special Access Rules

See related Salesforce Help for each feature for permission and edition requirements.

## Fields

### canUseAdoptionApps

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** Indicates whether an org can access Lightning Experience transition tools (`true`) or not (`false`). Examples of these tools are Salesforce Optimizer, Lightning Experience Transition Assistant, and the Lightning Experience Readiness Report. The default is `false`. This field applies only to orgs with the External Application Settings page in Setup. Otherwise, this field has no effect.

### doesScheduledSwitcherRunDaily

- **Type:** boolean
- **Required:** No
- **Description:** Indicates where users are automatically switched from Salesforce Classic to Lightning Experience every day (`true`) or weekly (`false`). If `false`, then users are switched weekly. The default is `false`. See [Encourage Users to Stay in Lightning Experience](https://help.salesforce.com/articleView?id=lex_enable_users_autoswitch.htm) in Salesforce Help.

### enableCustomHelpGlobalSection

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a custom section has been added to the Lightning Experience Help Menu (`true`) or not (`false`). The default is `false`. See [Define Custom Help for the Lightning Experience Help Menu](https://help.salesforce.com/articleView?id=customhelp_lexhelpmenu.htm) in Salesforce Help for more information.

### enableHelpMenuShowFeedback

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Give Feedback to Salesforce link in the Lightning Experience Help Menu is visible to users (`true`) or not (`false`). The default is `true`. Even if `false`, admins always see all links in the Help Menu. See [Define Custom Help for the Lightning Experience Help Menu](https://help.salesforce.com/articleView?id=customhelp_lexhelpmenu.htm) in Salesforce Help for more information.

### enableHelpMenuShowHelp

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Help For This Page section in the Lightning Experience Help Menu is visible to users (`true`) or not (`false`). The default is `true`. Even if `false`, admins always see all links in the Help Menu. See [Define Custom Help for the Lightning Experience Help Menu](https://help.salesforce.com/articleView?id=customhelp_lexhelpmenu.htm) in Salesforce Help for more information.

Available in API version 64.0 and earlier.

### enableHelpMenuShowNewUser

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Getting Started section in the Lightning Experience Help Menu is visible to users (`true`) or not (`false`). The default is `true`. Even if `false`, admins always see all links in the Help Menu. See [Define Custom Help for the Lightning Experience Help Menu](https://help.salesforce.com/articleView?id=customhelp_lexhelpmenu.htm) in Salesforce Help for more information.

Available in API version 64.0 and earlier.

### enableHelpMenuShowSearch

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Search Documentation link in the Lightning Experience Help Menu is visible to users (`true`) or not (`false`). The default is `true`. Even if `false`, admins always see all links in the Help Menu. See [Define Custom Help for the Lightning Experience Help Menu](https://help.salesforce.com/articleView?id=customhelp_lexhelpmenu.htm) in Salesforce Help for more information.

Available in API version 64.0 and earlier.

### enableHelpMenuShowSfdcContent

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether any Salesforce-created help resources in Lightning Experience Help Menu are visible to users (`true`) or not (`false`). The default is `true`. Even if `false`, admins always see all links in the Help Menu. See [Define Custom Help for the Lightning Experience Help Menu](https://help.salesforce.com/articleView?id=customhelp_lexhelpmenu.htm) in Salesforce Help for more information.

### enableHelpMenuShowShortcut

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the View Keyboard Shortcuts link in the Lightning Experience Help Menu is visible to users (`true`) or not (`false`). The default is `true`. Even if `false`, admins always see all links in the Help Menu. See [Define Custom Help for the Lightning Experience Help Menu](https://help.salesforce.com/articleView?id=customhelp_lexhelpmenu.htm) in Salesforce Help for more information.

### enableHelpMenuShowSupport

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Go to Salesforce Help link in the Lightning Experience Help Menu is visible to users (`true`) or not (`false`). The default is `true`. Even if `false`, admins always see all links in the Help Menu. See [Define Custom Help for the Lightning Experience Help Menu](https://help.salesforce.com/articleView?id=customhelp_lexhelpmenu.htm) in Salesforce Help for more information.

### enableHelpMenuShowTrailhead

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Go to Trailhead link in the Lightning Experience Help Menu is visible to users (`true`) or not (`false`). The default is `true`. Even if `false`, admins always see all links in the Help Menu. See [Define Custom Help for the Lightning Experience Help Menu](https://help.salesforce.com/articleView?id=customhelp_lexhelpmenu.htm) in Salesforce Help for more information.

### enableIBILOptOutDashboards

- **Type:** boolean
- **Required:** No
- **Version:** Deprecated in API version 51.0 and later.
- **Description:** Indicates whether the It’s Better in Lightning prompt about Dashboards is hidden from users (`true`) or not (`false`). The default is `true`.

### enableIBILOptOutEvents

- **Type:** boolean
- **Required:** No
- **Version:** Deprecated in API version 51.0 and later.
- **Description:** Indicates whether the It’s Better in Lightning prompt about Events/Calendar is hidden from users (`true`) or not (`false`). The default is `true`.

### enableIBILOptOutReports

- **Type:** boolean
- **Required:** No
- **Version:** Deprecated in API version 51.0 and later.
- **Description:** Indicates whether the It’s Better in Lightning prompt about Reports is hidden from users (`true`) or not (`false`). The default is `true`.

### enableIBILOptOutTasks

- **Type:** boolean
- **Required:** No
- **Version:** Deprecated in API version 51.0 and later.
- **Description:** Indicates whether the It’s Better in Lightning prompt about Tasks is hidden from users (`true`) or not (`false`). The default is `true`.

### enableLexToClassicFeedbackEnable

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Switch to Salesforce Classic Feedback Form is shown to users (`true`) or not (`false`). The default is `false`. See [Switch to Salesforce Classic Feedback Form](https://help.salesforce.com/articleView?id=lex_encourage_work_feedback.htm) in Salesforce Help for more information.

### enableOrchestrationInSandbox

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether adoption assistance and other in-app guidance is shown to users in sandbox orgs (`true`) or not (`false`). The default is `false`. See [Define Prompts in Lightning Experience in Salesforce Help](https://help.salesforce.com/articleView?id=customhelp_lex_prompt_add.htm) for more information.

### enableOrgUserAssistEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether all custom in-app guidance created by an org is shown to users (`true`) or not (`false`). Doesn’t affect active status. The default is `true`. See [Define Prompts in Lightning Experience in Salesforce Help](https://help.salesforce.com/articleView?id=customhelp_lex_prompt_add.htm) for more information.

### enableScheduledSwitcher

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users are automatically switched from Salesforce Classic to Lightning Experience (`true`) or not (`false`). The default is `true`. See [Encourage Users to Stay in Lightning Experience](https://help.salesforce.com/articleView?id=lex_enable_users_autoswitch.htm) in Salesforce Help.

### enableSfdcProductFeedbackSurvey

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Salesforce Product Feedback Form is shown to users (`true`) or not (`false`). The default is `true`. See [Salesforce Product Feedback Form](https://help.salesforce.com/articleView?id=lex_encourage_work_sfdc_feedback.htm) in Salesforce Help for more information.

### enableShowSalesforceUserAssist

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether all standard in-app guidance created by Salesforce is shown to users (`true`) or not (`false`). Doesn’t affect active status. The default is `true`. See [Define Prompts in Lightning Experience in Salesforce Help](https://help.salesforce.com/articleView?id=customhelp_lex_prompt_add.htm) for more information.

### isAutoTransitionDelayed

- **Type:** boolean
- **Required:** No

### isCrucNotificationDisabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether all notifications about the Winter ’20 Turn on Lightning Experience critical update are hidden from admins (`true`) or not (`false`). The default is `false`.

### isCustomProfileAutoTransitionDelayed

- **Type:** boolean
- **Required:** No

### isLEXWelcomeMatDisabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Lightning Experience welcome mat is hidden from users the first time they log into the user interface (`true`) or not (`false`). The default is `false`. See [Lightning Experience Welcome Mat](https://help.salesforce.com/articleView?id=lex_encourage_work_welcome_mat.htm) in Salesforce Help for more information.

### isMeetTheAssistantDisabledInClassic

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether all notifications about the Lightning Experience Transition Assistant are hidden from admins in Salesforce Classic (`true`) or not (`false`). The default is `false`.

### isMeetTheAssistantDisabledInLightning

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether all notifications about the Lightning Experience Transition Assistant are hidden from admins in Lightning Experience (`true`) or not (`false`). The default is `false`.

### isSmartNudgesDisabled

- **Type:** boolean
- **Required:** No

### optimizerAppEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Salesforce Optimizer is turned on in the org (`true`) or not (`false`). The default is `false`. See [Improve Your Implementation with Salesforce Optimizer](https://help.salesforce.com/articleView?id=optimizer_introduction.htm) in Salesforce Help.

### suggestedForYou

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Suggested For You is turned on in the org (`true`) or not (`false`). The default is `true`. See [Suggested For You](https://help.salesforce.com/s/articleView?id=sf.suggested_for_you.htm) in Salesforce Help.

## Declarative Metadata Sample Definition

The following is an example of a UserEngagementSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<UserEngagementSettings xmlns="http://soap.sforce.com/2006/04/metadata">
   <canUseAdoptionApps>false</canUseAdoptionApps>
   <doesScheduledSwitcherRunDaily>true</doesScheduledSwitcherRunDaily>
   <enableCustomHelpGlobalSection>true</enableCustomHelpGlobalSection>
   <enableHelpMenuShowSfdcContent>true</enableHelpMenuShowSfdcContent>
   <enableHelpMenuShowShortcut>true</enableHelpMenuShowShortcut>
   <enableHelpMenuShowSupport>true</enableHelpMenuShowSupport>
   <enableHelpMenuShowTrailhead>true</enableHelpMenuShowTrailhead>
   <enableIBILOptOutDashboards>true</enableIBILOptOutDashboards>
   <enableIBILOptOutEvents>true</enableIBILOptOutEvents>
   <enableIBILOptOutReports>true</enableIBILOptOutReports>
   <enableIBILOptOutTasks>true</enableIBILOptOutTasks>
   <enableLexToClassicFeedbackEnable>true</enableLexToClassicFeedbackEnable>
   <enableOrgUserAssistEnabled>true</enableOrgUserAssistEnabled>
   <enableScheduledSwitcher>true</enableScheduledSwitcher>
   <enableSfdcProductFeedbackSurvey>true</enableSfdcProductFeedbackSurvey>
   <enableOrchestrationInSandbox>true</enableOrchestrationInSandbox>
   <enableShowSalesforceUserAssist>true</enableShowSalesforceUserAssist>
   <isCrucNotificationDisabled>false</isCrucNotificationDisabled>
   <isLEXWelcomeMatDisabled>false</isLEXWelcomeMatDisabled>
   <isMeetTheAssistantDisabledInClassic>false</isMeetTheAssistantDisabledInClassic>
   <isMeetTheAssistantDisabledInLightning>false</isMeetTheAssistantDisabledInLightning>
   <optimizerAppEnabled>true</optimizerAppEnabled>
</UserEngagementSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
   <types>
      <members>UserEngagement</members>
      <name>Settings</name>
   </types>
   <version>47.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

