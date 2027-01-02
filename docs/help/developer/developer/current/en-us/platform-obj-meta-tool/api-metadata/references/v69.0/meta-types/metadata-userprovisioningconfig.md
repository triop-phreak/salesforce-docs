---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39bca2713db501f0d08e86128ca28b854ba3c7d054e86711979ce0d6d028bd54
title: UserProvisioningConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-userprovisioningconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-userprovisioningconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 490ece4d4669a622fa27b887eabfdf17b1234d8b70180edbbc51a8ecf3d2ba78
products:
  - Salesforce Platform
---
# UserProvisioningConfig

Represents information to use during a user provisioning request flow, such as the attributes for an update.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

UserProvisioningConfig components have the suffix `.userProvisioningConfig` and are stored in the ` UserProvisioningConfigs` directory.

## Version

Introduced in API version 49.0.

## Fields

### approvalRequired

- **Type:** string
- **Required:** No
- **Description:** Indicates whether approvals are required for provisioning users for the associated connected app. If the value is null, no approval is required.

### connectedApp

- **Type:** string
- **Required:** Yes
- **Description:** The ID of the connected app for which users are being provisioned.

### enabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether user provisioning is enabled for the associated connected app (`true`) or not (`false`). Default setting is `false`.

### enabledOperations

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** Lists the operations, as comma-separated values, that create a user provisioning request for the associated connected app. Allowed values are:
- **Possible values:**
  - **Create**
  - **Update**
  - **EnableAndDisable** — (activation and deactivation)
  - **SuspendAndRestore** — (freeze and unfreeze)

### flow

- **Type:** string
- **Required:** No
- **Description:** User Provisioning flow type which includes a reference to the Apex `UserProvisioningPlugin` class. The flow calls the third-party service’s API to manage user account provisioning on that system.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** The primary label for this object. This value is the internal label that doesn’t get translated.

### namedCredential

- **Type:** string
- **Required:** No
- **Description:** The Salesforce ID of the named credential that’s used for a request. The named credential identifies the third-party system and the third-party authentication settings.

### notes

- **Type:** string
- **Required:** No
- **Description:** Serves as a place for admins to add any additional information about the configuration. This field is for internal reference only, and is not used by any process.

### onUpdateAttributes

- **Type:** string
- **Required:** No
- **Description:** Lists the user attributes, as comma-separated values, that generate a user provisioning request during an update.

### reconFilter

- **Type:** string
- **Required:** No
- **Description:** When collecting and analyzing users on a third-party system, the plug-in uses this filter to limit the scope of the collection.

### userAccountMapping

- **Type:** string
- **Required:** No
- **Description:** Stores the attributes used to link the Salesforce user to the account on the third-party system, in JSON format. For example:

```
{"linkingSalesforceUserAttribute":"Username", 
"linkingTargetUserAttribute":"Email"}
```

## Declarative Metadata Sample Definition

The following is an example of a UserProvisioningConfig component.

```
<?xml version="1.0" encoding="UTF-8"?>
<UserProvisioningConfig xmlns="http://soap.sforce.com/2006/04/metadata">
    <approvalRequired>True</approvalRequired>
    <enabled>true</enabled>
    <enabledOperations>NA</enabledOperations>
    <connectedApp>ExampleApp</connectedApp>
    <masterLabel>label</masterLabel>
    <notes>note</notes>
    <onUpdateAttributes>attri</onUpdateAttributes>
    <reconFilter>filter</reconFilter>
    <userAccountMapping>mapping</userAccountMapping>
</UserProvisioningConfig>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>UPC</members>
        <name>UserProvisioningConfig</name>
    </types>
    <version>49.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

