---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f231b793921b22a43e7a5f7e901d6a48b4f3a7164020dc674cfdf684b4733c80
title: ProfilePasswordPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-profilepasswordpolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-profilepasswordpolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 869ba34abc30dbd59e7abbb7bd85b384b64b1b1c75965e9cfdc719c55a4944d3
products:
  - Salesforce Platform
---
# ProfilePasswordPolicy

Represents a profile’s password policies. Profile password policies override org-wide password policies for that profile’s users. Use ProfilePasswordPolicy to retrieve password policies for a given profile.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ProfilePasswordPolicy components have the suffix `.profilePasswordPolicy` and are stored in the `profilePasswordPolicies` folder.

## Version

Introduced in API version 40.0.

## Fields

### forgotPasswordRedirect

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 43.0
- **Description:** If `true`, reset password links in forgot password emails don’t immediately expire the first time they’re clicked. Instead, the links stay active until a user confirms the password reset request on an interstitial page. The default value is `false`.

### isDisabled

- **Type:** boolean
- **Required:** No

### lockoutInterval

- **Type:** int
- **Required:** Yes
- **Description:** Required. The duration of the login lockout, in minutes. If users are locked out, they must wait until the lockout period expires. Valid values: `0`, `15`, `30`, `60`.

### maxLoginAttempts

- **Type:** int
- **Required:** Yes
- **Description:** Required. The number of times a user can enter a wrong password before getting locked out. Valid values: `0`, `3`, `5`, `10`.

### minimumPasswordLength

- **Type:** int
- **Required:** Yes
- **Description:** Required. Minimum number of characters required for a password. Valid values: `5`–`50`.

### minimumPasswordLifetime

- **Type:** boolean
- **Required:** No
- **Description:** If `true`, a user cannot change a password more than once in a 24-hour period.

### obscure

- **Type:** boolean
- **Required:** No
- **Description:** If `true`, answers to security questions are hidden as the user types.

### passwordComplexity

- **Type:** int
- **Required:** Yes
- **Description:** Required. Level of complexity required for the character types in a user’s password.

- If `0`, the password can contain any type of character.
- If `1`, the password must contain at least one alphabetic character and 1 number.
- If `2`, the password must contain at least one alphabetic character, one number, and one of the following special characters: ! # $ % - _ = + < >.
- If `3`, the password must contain at least one number, one uppercase letter, and one lowercase letter.
- If `4`, the password must contain at least one number, one uppercase letter, one lowercase letter, and one of the following special characters: ! # $ % - _ = + < >.

### passwordExpiration

- **Type:** int (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Number of days until user passwords expire and must be changed.
- **Possible values:**
  - **0** — If set to `0`, the password never expires.
  - **30**
  - **60**
  - **90**
  - **180**
  - **365**

### passwordHistory

- **Type:** int
- **Required:** Yes
- **Description:** Required. Number of previous passwords to save. Saving passwords is required to ensure that users reset their password to a new, unique password. This value must be set before a password reset succeeds. If `0`, `passwordExpiration` must be set to `0`.

### passwordQuestion

- **Type:** int
- **Required:** Yes
- **Description:** Required. If set to `1`, the answer to the password hint cannot contain the password itself. If `0`, the answer has no restrictions.

### profile

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the user profile.

## Declarative Metadata Sample Definition

The following is an example of a ProfilePasswordPolicy component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ProfilePasswordPolicy xmlns="http://soap.sforce.com/2006/04/metadata">
    <forgotPasswordRedirect>true</forgotPasswordRedirect>    
    <lockoutInterval>30</lockoutInterval>
    <maxLoginAttempts>0</maxLoginAttempts>
    <minimumPasswordLength>7</minimumPasswordLength>
    <minimumPasswordLifetime>false</minimumPasswordLifetime>
    <obscure>false</obscure>
    <passwordComplexity>1</passwordComplexity>
    <passwordExpiration>0</passwordExpiration>
    <passwordHistory>0</passwordHistory>
    <passwordQuestion>1</passwordQuestion>
    <profile>platformportal</profile>
</ProfilePasswordPolicy>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

