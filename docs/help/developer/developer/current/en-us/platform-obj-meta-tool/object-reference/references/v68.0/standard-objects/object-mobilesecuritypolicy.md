---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54284d783302a4e5db3c3e93956cfc6ccf7f89a2433bee488e0940f9e263f916
title: MobileSecurityPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-mobilesecuritypolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-mobilesecuritypolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eac5656add19210ff5f0666821d6717ade0f9ef6106b57e7f5a4ea54886d99a9
products:
  - Salesforce Platform
---
# MobileSecurityPolicy

Enables mobile security policies on the Salesforce mobile app with Enhanced Mobile Security.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. Because changing terms in our code can break current implementations, we maintained this object’s name.

## Version

Introduced in API version 50.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Accessing this object requires the Enhanced Mobile App Security add-on subscriptions and the Enforce Enhanced Mobile App Security user permission.

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### EffectiveDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date a mobile security policy is enforced.

### IsEnabled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** A value indicating whether a mobile security policy is enabled.

The default value is 'false'.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The two-to five-character code that represents the language and locale ISO.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The label of the mobile security policy.

### MobilePlatform

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The mobile operating system.
- **Possible values:**
  - **Android** — Android
  - **iOS** — iOS

### MobileSecurityAssignmentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 55.0
- **Description:** Indicates the ID of the mobile security assignment.

This is a relationship field.
- **Relationship name:** MobileSecurityAssignment
- **Relationship type:** relationship
- **Refers to:** [MobileSecurityAssignment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-mobilesecurityassignment.html)

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that aren’t Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### RuleValue

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Value of the mobile security policy rule.

### RuleValueType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of mobile security policy rule.
- **Possible values:**
  - **Boolean** — Boolean
  - **Text** — Text
  - **TextList** — TextList

### SeverityLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The severity level of a mobile security policy.
- **Possible values:**
  - **Critical** — Critical
  - **Error** — Error
  - **Info** — Info
  - **Warn** — Warn

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of mobile security policy.
- **Possible values:**
  - **AllowedDeviceList** — AllowedDeviceList — Allowed Device List
  - **Block3dTouch** — Block3dTouch — Block 3D Touch
  - **BlockCalendar** — BlockCalendar — Block Calendar
  - **BlockCamera** — BlockCamera — Block Camera
  - **BlockContacts** — BlockContacts — Block Contacts
  - **BlockCustomKeyboard** — BlockCustomKeyboard — Block Custom Keyboard
  - **BlockFileBackup** — BlockFileBackup — Block File Backup
  - **BlockMicrophone** — BlockMicrophone — Block Microphone
  - **BlockOsSharing** — BlockOsSharing — Block OS Share Actions
  - **BlockedDeviceList** — BlockedDeviceList — Blocked Device List
  - **BrowserUriScheme** — BrowserUriScheme — Mobile Browser URI Scheme
  - **CheckBiometric** — CheckBiometric — Check Biometric Login Data
  - **DevicePasscode** — DevicePasscode — Require Device Passcode
  - **DisableUrlCaching** — DisableUrlCaching — Disable URL Caching
  - **JailbrokenDevice** — JailbrokenDevice — Block Jailbroken Device
  - **LogCertPin** — LogCertPin — Log Certificate Pinning
  - **LogEmail** — LogEmail — Log Email
  - **LogPhonecall** — LogPhonecall — Log Phone Call
  - **LogPolicyResult** — LogPolicyResult — Log Security Policy Evaluation Result
  - **LogScreenshot** — LogScreenshot — Log Screenshot
  - **LogTextmessage** — LogTextmessage — Log SMS
  - **LogoutAfterRestart** — LogoutAfterRestart — Log Out User After Device Restart
  - **LogoutOnBiometricChange** — LogoutOnBiometricChange — Log Out User After Changing Biometric Login Data
  - **MalwareDetection** — MalwareDetection — Malware Detection
  - **ManInMiddle** — ManInMiddle — Block Man In The Middle Attack
  - **MaxOffline** — MaxOffline — Maximum Days Offline Without Policy Refresh
  - **MaximumAppVersion** — MaximumAppVersion — Maximum Application Version
  - **MaximumOsVersion** — MaximumOsVersion — Maximum OS Version
  - **MinimumAppVersion** — MinimumAppVersion — Minimum Application Version
  - **MinimumOsVersion** — MinimumOsVersion — Minimum OS Version
  - **MinimumSecurityPatchVersion** — MinimumSecurityPatchVersion — Minimum Security Patch Version
  - **PhonecallUriScheme** — PhonecallUriScheme — Phone Call Application Handler
  - **Screenshot** — Screenshot — Block Screenshot

