---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 814af2200ab2394de17837a45f2ceb8e89409c232df5c5b73faab18f270b1f5e
title: SocialCustomerServiceSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-socialcustomerservicesettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-socialcustomerservicesettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1cfa947592fadc7ac008deac72c9a9033d8fba8b7438f97de9861208140d8e20
products:
  - Salesforce Platform
---
# SocialCustomerServiceSettings

Represents Social Customer Service settings such as how to format inbound content from social posts to cases.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

SocialCustomerServiceSettings components have the suffix `settings` and are stored in the `settings` folder. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 41.0.

## Fields

### caseSubjectOption

- **Type:** CaseSubjectOption (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Specifies an option from which inbound social content is formatted to appear in case records’ **Case Subject** field.
- **Possible values:**
  - **SocialPostSource**
  - **SocialPostContent**
  - **BuildCustom**

### enableAllFBResponseAccounts

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** Indicates whether responses from all Facebook managed accounts are enabled. If this setting is disabled, responses to a Facebook post can only be sent from the account that the original customer post was directed to. The default value is `true`.

### enableInboundProcessingConcurrency

- **Type:** boolean
- **Required:** No

### enableSocialApprovals

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether social approvals are enabled. To learn more, see [Enable Social Post Approvals](https://help.salesforce.com/articleView?id=social_customer_service_approvals.htm).The default value is `false`.

### enableSocialCaseAssignmentRules

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether case assignment rules are enabled. Use case assignment rules to determine how cases are assigned to users or put into queues as they are created. The default value is `false`.

### enableSocialCustomerService

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether to enable the Social Customer Service feature. The default value is `false`.

### enableSocialPersonaHistoryTracking

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether to enable Social Persona history tracking. History tracking helps identify who made what changes when, and for differentiating between automatic and manual changes. The default value is `false`.

### enableSocialPostHistoryTracking

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether to enable Social Post history tracking. History tracking helps identify who made what changes when, and for differentiating between automatic and manual changes. The default value is `false`.

### enableSocialReceiveParentPost

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether to use the original social post that initiated the case as the parent record. The default value is `false`.

## Declarative Metadata Sample Definition

This is a sample of a `SocialCustomerServiceSettings.settings` file.

```
<?xml version="1.0" encoding="UTF-8"?>
<SocialCustomerServiceSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <caseSubjectOption>SocialPostSource</caseSubjectOption>
    <enableSocialApprovals>true</enableSocialApprovals>
    <enableSocialCaseAssignmentRules>false</enableSocialCaseAssignmentRules>
    <enableSocialCustomerService>true</enableSocialCustomerService>
    <enableSocialPersonaHistoryTracking>false</enableSocialPersonaHistoryTracking>
    <enableSocialPostHistoryTracking>false</enableSocialPostHistoryTracking>
    <enableSocialReceiveParentPost>true</enableSocialReceiveParentPost>
</SocialCustomerServiceSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>SocialCustomerService</members>
        <name>Settings</name>
    </types>
    <version>47.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

