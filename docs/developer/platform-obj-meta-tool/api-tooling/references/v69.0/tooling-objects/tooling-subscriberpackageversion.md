---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e02ecdf903bb93d07b20223593be8bc6ad27514c3b3112f41ac6c9da6691f898
title: SubscriberPackageVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-subscriberpackageversion.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-subscriberpackageversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d3d3272c4b2b7490551855aa851112a2136290985297c32a81ce970daf6bf71
products:
  - Salesforce Platform
---

# SubscriberPackageVersion

Represents a package version (first- or second-generation) across all Salesforce instances.

## Version

Introduced in API version 36.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`, `retrieve()`

## Supported REST API Methods

`GET`, `Query`

## Fields

### AppExchangeDescription

- **Type:** text
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The AppExchange description for this package.

If the AppExchange listing for the package doesn’t contain a value for this field, the field’s value is `null`.

### AppExchangeLogoUrl

- **Type:** text
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The URL that AppExchange uses to display the logo for this package.

If the AppExchange listing for the package doesn’t contain a value for this field, the field’s value is `null`.

### AppExchangePackageName

- **Type:** text
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The AppExchange name for this package.

If the AppExchange listing for the package doesn’t contain a value for this field, the field’s value is `null`.

### AppExchangePublisherName

- **Type:** text
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The AppExchange publisher name for this package.

If the AppExchange listing for the package doesn’t contain a value for this field, the field’s value is `null`.

### BuildNumber

- **Type:** integer
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Part of the version number of a package version. The complete version number format is `major.minor.patch.build`—for example, in `1.2.0.5` the build number is `5`.

### CspTrustedSites

- **Type:** complexvaluetype
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** List of new Trusted URLs ([CspTrustedSite](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-csptrustedsite.md)) that the user must authorize before installing the package version. Package upgrades don't include previously installed Trusted URLs.

### Dependencies

- **Type:** complexvaluetype
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 44.0
- **Description:** Other subscriber package versions that this subscriber package version depends on.

### Description

- **Type:** text
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Description of the package.

### InstallValidationStatus

- **Type:** staticenum
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Status of the validation tests that are run during the package version install.

### IsBeta

- **Type:** boolean
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 41.0
- **Description:** Indicates whether the package version is released (`false`).

### IsDeprecated

- **Type:** boolean
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Specifies whether this package version has been marked as deprecated (`true`) or not (`false`).

### IsManaged

- **Type:** boolean
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Specifies whether this package is managed (`true`) or not (`false`).

### IsOrgDependent

- **Type:** boolean
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** Indicates whether the package depends on unpackaged metadata in the installation org (`true`) or not (`false`). This field applies to unlocked packages only. The default value is `false`.

### IsPasswordProtected

- **Type:** boolean
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Specifies whether installation of this package version requires the user to provide an installation key (`true`) or not (`false`).

### IsSecurityReviewed

- **Type:** boolean
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 41.0
- **Description:** Specifies whether the package has passed the security review required for publishing in AppExchange.

### MajorVersion

- **Type:** integer
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Part of the version number of a package version. The complete version number format is `major.minor.patch.build`—for example, in `1.2.0.5` the major version is `1`.

### MinorVersion

- **Type:** integer
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Part of the version number of a package version. The complete version number format is `major.minor.patch.build`—for example, in `1.2.0.5` the minor version is `2`.

### Name

- **Type:** name
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Name of the package.

### Package2ContainerOptions

- **Type:** staticenum
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 41.0
- **Description:** Container options for the second-generation package. These options determine the upgrade and editability rules.

### PatchVersion

- **Type:** integer
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Part of the version number of a package version. The complete version number format is `major.minor.patch.build`—for example, in `1.2.0.5` the patch version is `0`.

### PostInstallUrl

- **Type:** text
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The fully qualified URL of the post-installation instructions. Instructions are shown as a link after installation and are available from the package detail view.

### Profiles

- **Type:** complexvaluetype
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** List of profiles for which the package was installed.

### PublisherName

- **Type:** text
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the publisher of this package.

### ReleaseNotesUrl

- **Type:** text
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The fully qualified URL of the package release notes. Release notes are shown as a link during the installation process and are available from the package detail view after installation.

### ReleaseState

- **Type:** staticenum
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** If the package version is a beta version, the value is `Beta`. Otherwise, the value is `Released`.

### RemoteSiteSettings

- **Type:** complexvaluetype
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** List of new Remote Site Settings that the user must authorize before installing the package. Package upgrades don’t include previously installed Remote Site Settings.

### SubscriberPackageId

- **Type:** ID
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the parent SubscriberPackage. The ID starts with the string `033`.

This value is case-sensitive and must be unique.

## SubscriberPackageCspTrustedSites

Represents the list of new Trusted URLs that the user must authorize before installing the package version. Available in API version 41.0 and later. In API version 58.

| Field | Details |
| --- | --- |
| `settings` | - **Type** - **Description**: List of Trusted URLs ([CspTrustedSite](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-csptrustedsite.md)) that have been added to the package. These sites must be authorized before installation. If the AppExchange listing for the package doesn’t contain a value for this field, the field’s value is `null`. |

## SubscriberPackageCspTrustedSite

Represents a new Trusted URLs ([CspTrustedSite](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-csptrustedsite.md)) that the user must authorize before installing the package version. Available in API version 41.0 and later.

| Field | Details |
| --- | --- |
| `endpointUrl` | - **Type**: string - **Description**: The URL associated with the [CspTrustedSite](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-csptrustedsite.md). |

## SubscriberPackageDependencies

Represents a list of subscriber package version IDs that a subscriber package version depends on. Available in API version 44.0 and later.

| Field | Details |
| --- | --- |
| `ids` | - **Type**: SubscriberPackageDependency - **Description**: List of SubscriberPackageDependency IDs: 04t IDs for the package versions that a subscriber package version depends on. |

## SubscriberPackageProfiles

Represents a mapping between the profiles contained in the package and the profiles that are applied in the target subscriber org. Available in API version 41.0 and later.

| Field | Details |
| --- | --- |
| `destinationProfiles` | - **Type** - **Description**: The profiles that the administrator installing the package in a target subscriber org actually applies. |
| `sourceProfiles` | - **Type** - **Description**: The profiles that are contained in the package that is being installed. |

## SubscriberPackageDestinationProfile

Represents the profile that an administrator applies when installing the package in a target subscriber org. Available in API version 41.0 and later.

| Field | Details |
| --- | --- |
| `description` | - **Type**: string - **Description**: The description of the profile. |
| `displayName` | - **Type**: string - **Description**: The display name of this profile. |
| `name` | - **Type**: string - **Description**: The name of the profile. |
| `noAccess` | - **Type**: boolean - **Description**: Returns `true` if the profile is internal. |
| `profileId` | - **Type**: string - **Description**: The ID of the profile. |
| `type` | - **Type**: string - **Description**: The API name of the profile. |

## SubscriberPackageSourceProfile

Represents a profile contained in the package to be installed. Available in API version 41.0 and later.

| Field | Details |
| --- | --- |
| `label` | - **Type**: string - **Description**: The profile label. |
| `value` | - **Type**: string - **Description**: The name of the profile. |

## SubscriberPackageRemoteSiteSettings

Represents a list of Remote Site Settings (RSS) that have been added to the package since the last version. Available in API version 41.0 and later.

| Field | Details |
| --- | --- |
| `settings` | - **Type** - **Description**: List of RSS added to the package since the last version. |

## SubscriberPackageRemoteSiteSetting

Defines a URL to an external service. The administrator of the subscriber org must authorize access to these services. Available in API version 41.0 and later.

| Field | Details |
| --- | --- |
| `secure` | - **Type**: boolean - **Description**: Returns `true` if the URL uses the `https` protocol. Applies only if protocol security is enabled. |
| `url` | - **Type**: string - **Description**: The URL of the remote service. |

## Usage

Represents a version of an installable package. To query this object, include an ID (begins with 04t) in your SOQL `WHERE` clause.

For subscriber package versions with no installation keys, queries must include an ID value, but an `InstallationKey` value is not required.

```
SELECT Dependencies FROM SubscriberPackageVersion
   WHERE ID = '04txxxxxxxxxxxx'
```

For unlocked package versions that have installation keys, queries must include both an ID value and an `InstallationKey` value.

```
SELECT Dependencies FROM SubscriberPackageVersion
   WHERE ID = '04txxxxxxxxxxxx' AND InstallationKey='password123'
```

For managed first- and second-generation package versions that have installation keys and for unlocked package versions that are installed in your org, queries must include an ID value, but an `InstallationKey` value is optional.

```
SELECT Dependencies FROM SubscriberPackageVersion
   WHERE ID = '04txxxxxxxxxxxx'
```

```
SELECT Dependencies FROM SubscriberPackageVersion
   WHERE ID = '04txxxxxxxxxxxx' AND InstallationKey='password123'
```

