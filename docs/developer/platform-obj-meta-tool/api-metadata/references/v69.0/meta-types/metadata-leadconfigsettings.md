---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e36f4fa54fdc986cf4b1a1009252d4030a87a6e56eec0f2b215e96436743e55e
title: LeadConfigSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-leadconfigsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-leadconfigsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98f5ad9cda6bc054c6ebbb31311ef21aed9c6d8874e56b357fd92ae404df4699
products:
  - Salesforce Platform
---

# LeadConfigSettings

Represents configuration settings for Leads that control how they are converted and displayed, and what actions are available.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

LeadConfigSettings values are stored in the `LeadConfig.settings` file in the `settings` folder. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 47.0.

## Fields

### doesEnableLeadConvertDefaultSubjectBlankTaskCreation

- **Type:** boolean
- **Required:** No
- **Description:** Configures whether tasks without a subject are created during lead conversion. If `true`, tasks are created when the default subject field has no value. If `false`, only tasks with a subject are created.

### doesHideOpportunityInConvertLeadWindow

- **Type:** boolean
- **Required:** No
- **Description:** Hides the opportunity section of the Convert Lead window during lead conversion.

Default value is `false`.

### doesPreserveLeadStatus

- **Type:** boolean
- **Required:** No
- **Description:** If your org uses record types, the lead status changes to the lead status value of the new owner's record type during conversion. Set `doesPreserveLeadStatus` to `true` to preserve the value of the lead status during conversion.

Orgs that use record types can create a lead process that allows different lead status values for different record types. If `doesPreserveLeadStatus` is `false`, the lead status might change during lead conversion if the new owner's record type has a different default value for lead status.

Default value is `true`.

### doesSelectNoOpportunityOnConvertLead

- **Type:** boolean
- **Required:** No
- **Description:** Prevents an opportunity from being created when the lead is converted.

Default value is `false`.

### doesTrackHistory

- **Type:** boolean
- **Required:** No
- **Description:** Enables field history tracking for leads. When field history tracking is enabled, users can choose the fields they want to track.

Default value is `false`.

### enableConversionsOnMobile

- **Type:** boolean
- **Required:** No
- **Description:** Lets a user convert leads on their mobile devices. The Convert Lead action converts qualified leads to contacts.

Default value is `true`.

### enableOrgWideMergeAndDelete

- **Type:** boolean
- **Required:** No
- **Description:** Lets a user merge and delete leads. The user must also have the Public Read/Write/Transfer permission.

Default value is `false`.

### relateEmailsToContactOnConvert

- **Type:** boolean
- **Required:** No
- **Description:** Associates the lead's emails with the contact that it's converted to.

Default value is `false`.

### shouldLeadConvertRequireValidation

- **Type:** boolean
- **Required:** No
- **Description:** Enforces validation rules when converting leads.

Default value is `true`.

### shouldSendNotificationEmailWhenLeadOwnerUpdatesViaApexInLEX

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether an email notification is sent when the lead owner is updated through Apex in Lightning Experience.

Default value is `false`.

## Declarative Metadata Sample Definition

The following is an example of the LeadConfigSettings type:

```
<?xml version="1.0" encoding="UTF-8"?>
<LeadConfigSettings xmlns="http://soap.sforce.com/2006/04/metadata">
<doesEnableLeadConvertDefaultSubjectBlankTaskCreation>false</doesEnableLeadConvertDefaultSubjectBlankTaskCreation>
<doesHideOpportunityInConvertLeadWindow>false</doesHideOpportunityInConvertLeadWindow>
<doesPreserveLeadStatus>true</doesPreserveLeadStatus>
<doesSelectNoOpportunityOnConvertLead>false</doesSelectNoOpportunityOnConvertLead>
<doesTrackHistory>false</doesTrackHistory>
<enableConversionsOnMobile>true</enableConversionsOnMobile>
<enableOrgWideMergeAndDelete>false</enableOrgWideMergeAndDelete>
<shouldLeadConvertRequireValidation>true</shouldLeadConvertRequireValidation>
<shouldSendNotificationEmailWhenLeadOwnerUpdatesViaApexInLEX>false</shouldSendNotificationEmailWhenLeadOwnerUpdatesViaApexInLEX>
</LeadConfigSettings>
```

## Example Package Manifest

The following is an example package manifest used to deploy or retrieve the LeadConfig settings metadata for an organization:

```
<?xml version="1.0" encoding="UTF-8"?>
<!--

<Package xmlns="http://soap.sforce.com/2006/04/metadata">
 <types>
 <members>LeadConfig</members>
 <name>Settings</name>
 </types>
 <version>61.0</version>
</Package>
```

