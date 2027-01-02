---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7689182243adaf4c1c84e99806df49b0639f599d3837483d83b6648d9271a2f5
title: MobileSecurityPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-mobilesecuritypolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-mobilesecuritypolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a972d18f37db25773d6f4b7607b8438006b61b5a2780e41d4c6bc2c630c18e25
products:
  - Salesforce Platform
---
# MobileSecurityPolicy

Represents a mobile app security policy on the Salesforce mobile app with Enhanced Mobile App Security enabled. For a full description of each policy, see [Enable and Configure Mobile App Security Policies](https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_mam_setup_ui.htm&type=5).

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

MobileSecurityPolicy components have the suffix `.mobileSecurityPolicy` and are stored in the `mobileSecurityPolicies` folder.

## Version

Introduced in API version 53.0.

## Special Access Rules

The Enhanced Mobile App Security add-on subscription and the Enforce Enhanced Mobile App Security user permission are required to use this metadata type.

## Fields

### effectiveDate

- **Type:** dateTime
- **Required:** No
- **Description:** The date that a mobile security policy is enforced.

### isEnabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the mobile security policy is enabled. The default value is `false`, which means that the policy is disabled.

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** An auto-generated value that doesn’t impact the behavior of the metadata type. The default value is `false`.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. ​​A user-friendly name for MobileSecurityPolicy, which is defined when the MobileSecurityPolicy component is created.

### mobilePlatform

- **Type:** MobileSecurityMobilePlatform (enumeration of type string)
- **Required:** No
- **Description:** The mobile operating system of the mobile security policy.

Values are:
- **Possible values:**
  - **Android**
  - **iOS**

### mobileSecurityAssignment

- **Type:** string
- **Required:** No
- **Description:** The name of the mobile security assignment associated with the mobile security policy. See [MobileSecurityAssignment](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-mobilesecurityassignment.md).

### ruleValue

- **Type:** string
- **Required:** Yes
- **Description:** Required. The value of the mobile security policy rule.

### ruleValueType

- **Type:** MobileSecurityPolicyRuleValueType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of mobile security policy rule.

Values are:
- **Possible values:**
  - **Boolean**
  - **Text**
  - **TextList**

### severityLevel

- **Type:** MobileSecurityPolicySeverityLevel (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The severity level of a mobile security policy.

Values are:
- **Possible values:**
  - **Critical** — Wipes app data and logs user out
  - **Error** — Blocks access to the app until the issue is resolved, but doesn’t log user out
  - **Info** — Blocks prohibited action or logs user action and informs user
  - **Warn** — Notifies the user of the violation and recommends how to resolve, but user is able to continue using the app

### type

- **Type:** MobileSecurityPolicyType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of mobile security policy.

Values are:
- **Possible values:**
  - **AllowedDeviceList**
  - **Block3dTouch**
  - **BlockCalendar**
  - **BlockCamera**
  - **BlockContacts**
  - **BlockCustomKeyboard**
  - **BlockFileBackup**
  - **BlockMicrophone**
  - **BlockOsSharing**
  - **BlockedDeviceList**
  - **BrowserUriScheme**
  - **CheckBiometric**
  - **DevicePasscode**
  - **DisableUrlCaching**
  - **JailbrokenDevice**
  - **LogCertPin**
  - **LogEmail**
  - **LogPhonecall**
  - **LogPolicyResult**
  - **LogScreenshot**
  - **LogTextmessage**
  - **LogoutAfterRestart**
  - **LogoutOnBiometricChange**
  - **MalwareDetection**
  - **ManInMiddle**
  - **MaxOffline**
  - **MaximumAppVersion**
  - **MaximumOsVersion**
  - **MinimumAppVersion**
  - **MinimumOsVersion**
  - **MinimumSecurityPatchVersion**
  - **MininumAppVersion**
  - **PhonecallUriScheme**
  - **Screenshot**

## Declarative Metadata Sample Definition

The following is an example of a MobileSecurityPolicy component.

```
<?xml version="1.0" encoding="UTF-8"?>
<MobileSecurityPolicy xmlns="http://soap.sforce.com/2006/04/metadata">
    <effectiveDate>2022-08-09T22:04:56.000Z</effectiveDate>
    <isEnabled>true</isEnabled>
    <isProtected>false</isProtected>
    <masterLabel>MyMobileSecurityPolicy</masterLabel>
    <mobileSecurityAssignment>MyMobileSecurityAssignment</mobileSecurityAssignment>
    <ruleValue>true</ruleValue>
    <ruleValueType>Boolean</ruleValueType>
    <severityLevel>info</severityLevel>
    <type>BlockCalendar</type>
    <mobilePlatform>Android</mobilePlatform>
</MobileSecurityPolicy>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>MobileSecurityPolicy</name>
    </types>
    <version>61.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

