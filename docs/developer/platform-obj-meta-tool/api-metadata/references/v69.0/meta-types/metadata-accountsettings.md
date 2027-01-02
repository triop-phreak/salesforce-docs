---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc52a1246f68aba1ff7ced11856109b1e6e4e6530f6baf62d8212d8a1d1430ae
title: AccountSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-accountsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-accountsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22b82a62c0ed83f97f02922ea58154dce9e96fc205906fdbc84b68a3bf278821
products:
  - Salesforce Platform
---

# AccountSettings

Represents an org’s account settings for account teams, account owner report, and the **View Hierarchy** link.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

AccountSettings values are stored in the `Account.settings` file in the `settings` folder. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 29.0.

## Fields

### enableAccountDiscovery

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** When `true`, sets up Einstein Account Management dashboards and installs the related CRM Analytics and Customer Insights apps. The dashboards give users access to account health analytics including metrics on open pipeline, risk, and engagement scores.

Einstein Account Management is part of Revenue Intelligence, which is available for an additional cost.

### enableAccountHistoryTracking

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether history tracking is enabled for accounts (`true`) or not (`false`). The default value is `false`. If history tracking is disabled, the History related list is removed from account page layouts. However, history data is still available for reporting up to the date and time when tracking was disabled.

### enableAccountInsightsInMobile

- **Type:** boolean
- **Required:** No
- **Version:** Deprecated in API version 59.0 and later because the feature is no longer available.

Available in API version 47.0 to 58.0.
- **Description:** Indicates whether users can see Einstein Account Insights on their mobile device (`true`) or not (`false`). Insights appear in the Einstein Insights component, which is on account records and the Home page.

To use this feature, users must have the Einstein Account Insights permission.

### enableAccountOwnerReport

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Account Owner Report can (`true`) or can’t (`false`) be run by all users.

### enableAccountTeams

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether account teams are enabled (`true`) or not (`false`).

The Metadata API can’t be used to disable account teams.

### enableContactHistoryTracking

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 46.0
- **Description:** Indicates whether history tracking is enabled for contacts (`true`) or not (`false`).

### enableRelateContactToMultipleAccounts

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether users can relate a contact to multiple accounts (`true`) or only one account (`false`). The default value is `false`. If this feature (Contacts to Multiple Accounts) is disabled, secondary contact–account relationships created while the feature was enabled are deleted. Avoid using the Metadata API to enable this feature. Use the Account Settings page in Setup to enable Contacts to Multiple Accounts.

### enableReportsToOnPersonAccount

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** Indicates whether the **Reports To** field on Person Account, which corresponds to the `PersonReportsToId` field on the Account object, is enabled. The field allows users to associate person accounts and contacts with other person accounts or contacts that they report to.

### showViewHierarchyLink

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the default **View Hierarchy** link on all business account detail pages is visible (`true`) or hidden (`false`).

## Declarative Metadata Sample Definition

The following is an example of the Account.settings file:

```
<?xml version="1.0" encoding="UTF-8"?>
<AccountSettings xmlns="http://soap.sforce.com/2006/04/metadata">
	<enableAccountDiscovery>true</enableAccountDiscovery>
	<enableAccountHistoryTracking>true</enableAccountHistoryTracking>
	<enableAccountInsightsInMobile>false</enableAccountInsightsInMobile>
	<enableAccountOwnerReport>true</enableAccountOwnerReport>
	<enableAccountTeams>true</enableAccountTeams>
	<enableContactHistoryTracking>true</enableContactHistoryTracking>
	<enableRelateContactToMultipleAccounts>true</enableRelateContactToMultipleAccounts>
	<enableReportsToOnPersonAccount>true</enableReportsToOnPersonAccount>
	<showViewHierarchyLink>true</showViewHierarchyLink>
</AccountSettings>
```

## Example Package Manifest

The following is an example package manifest used to deploy or retrieve the Account settings metadata:

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
	<types>
 <members>Account</members>
 <name>Settings</name>
	</types>
	<version>29.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

