---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38ecbaaa743399f3ead871266e069bdeb257b9ace1501cc767dbff50eb0b1c27
title: CommunitiesSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-communitiessettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-communitiessettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85367470c55c956f6b7b79bde8b884d29eb0aadba3dffc718e3abf03e8e5357b
products:
  - Salesforce Platform
---

# CommunitiesSettings

Represents community settings for an org. Enable digital experiences and workspaces. Manage moderation, guest user and partner settings, and more.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

`CommunitiesSettings` values are stored in the `Communities.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there’s only one settings file for each settings component.

## Version

Introduced in API version 47.0.

## Fields

### applyLoginPageTypeToEmbeddedLogin

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 49.0
- **Description:** When `true`, applies the Experience Cloud site login page type (default, Login Discovery, Experience Builder, or Visualforce) to all Embedded Login implementations. When `false`, applies the username and password login page type to all Embedded Login implementations.

For orgs created before the Salesforce Summer ‘20 release, the default setting is `false`. For new orgs, the default setting is `true`.

### blockEmbeddedLoginUnknownURLRedirect

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 52.0
- **Description:** When `true`, blocks redirects to unknown URLs that are provided in the state parameter of the OAuth response during a server-side callback. Redirects are allowed when the URL is in the same host or domain as the site, or is allow-listed in the Embedded Login salesforce-allowed-domains meta tag. When `false`, all redirects are allowed.

For orgs created before the Salesforce Summer ‘21 release, the default setting is `false`. For new orgs, the default setting is `true`.

### canModerateAllFeedPosts

- **Type:** boolean
- **Required:** No
- **Description:** When `true`, allows moderation features, such as flags and rules, to be set on all feed posts including posts that are visible in Experience Cloud sites. When set to `false`, only feed posts in sites can be moderated. Default is `false`.

### canModerateInternalFeedPosts

- **Type:** boolean
- **Required:** No
- **Description:** When `true`, allows moderation features, such as flags and rules, to be set on record feed posts created by internal users. Such posts can also be visible in multiple sites. Default is `false`.

### embeddedVisualforcePages

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** When `true`, allows links to Visualforce pages from other Visualforce pages in Salesforce via the API. Default is `false`.

### enableCommunityWorkspaces

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** When `true`, allows admins to enable Experience Workspaces.

### enableCspContactVisibilityPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** When `true`, allows users to see contacts from private accounts that they have read access to, when the contact is controlled by the parent record.

### enableCspNotesOnAccConPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** When `true`, allows customer users to access notes and attachments associated with accounts and contacts.

### enableEnablePRM

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** When `true`, allows admins to enable partner users.

### enableExternalAccHierPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** When `true`, enables the External Account Hierarchy object.

### enableGuestPermDisOptOutCruc

- **Type:** boolean
- **Required:** No
- **Description:** When `true`, opts out of the critical update that automatically restricts certain default permissions for guest users.

### enableGuestRecordReassignOrgPref

- **Type:** boolean
- **Required:** No
- **Version:** Deprecated in API version 63.0 and later.

Available in API version 48.0 through 63.0.
- **Description:** When `true`, allows admins to set a default owner for records created by guest users.

### enableGuestSecurityOptOutCruc

- **Type:** boolean
- **Required:** No
- **Description:** When `true`, opts out of the critical update that enforces guest user security enhancements.

### enableGuvSecurityOptOutPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 49.0
- **Description:** When `true`, guest user visibility can be turned off.

### enableInviteChatterGuestEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** When `true`, allows guest users to be invited to use Chatter.

### enableNameFieldsUserPIIEnabled

- **Type:** boolean
- **Required:** No
- **Description:** When `true`, enables PII handling restrictions on name field values.

### enableNetPortalUserReportOpts

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** When `true`, allows external users in Experience Cloud sites, with permission, to run reports.

### enableNetworksEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** When `true`, allows users to enable digital experiences.

### enableOotbProfExtUserOpsEnable

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** When `true`, allows use of standard external profiles for self-registration and user creation.

### enablePowerCustomerCaseStatus

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** When `true`, allows users with Customer Community Plus licenses to change case status.

### enablePreventBadgeGuestAccess

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** When `true`, hides badges from guest users in Experience Builder sites.

### enablePRMAccRelPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** When `true`, enables Account Relationship object and Account Relationship Data Sharing Rule setup options.

### enableRelaxPartnerAccountFieldPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** When `true`, allows editing for partner account fields on and opportunities and leads.

### enableUnsupportedBrowserModalPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** When `true`, warnings about unsupported browsers are displayed in Experience Cloud sites.

### enableUsernameUniqForOrgPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** When `true`, username uniqueness is set at the org level.

## Declarative Metadata Sample Definition

The following is an example of a CommunitiesSettings component.

```
<CommunitiesSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <canModerateAllFeedPosts>true</canModerateAllFeedPosts>
    <canModerateInternalFeedPosts>true</canModerateInternalFeedPosts>
</CommunitiesSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
<types>
<members>Communities</members>
<name>Settings</name>
</types>
<version>47.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

