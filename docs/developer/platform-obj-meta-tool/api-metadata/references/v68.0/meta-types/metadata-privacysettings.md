---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bc18dc0ac38dbf7eb07f152e0fa01070140b642f50c898b4b8e20e763384bd9
title: PrivacySettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-privacysettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-privacysettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f74be834662adecf434cc273e0a3cb0912cf367088a6c583946f5d64af43a29f
products:
  - Salesforce Platform
---
# PrivacySettings

Represents an organization’s settings for data privacy and consent management.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

PrivacySettings values are stored in the `Privacy.settings` file in the `settings` directory. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 47.0.

## Special Access Rules

To use PrivacySettings, you need the Customize Application or Modify Data Classification user permission.

## Fields

### authorizationCaptureBrowser

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** Indicates whether browser information is captured during authorization consent capture (`true`) or not (`false`). The default value is `false`.

### authorizationCaptureEmail

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** Indicates whether email address is captured during authorization consent capture (`true`) or not (`false`). The default value is `false`.

### authorizationCaptureIp

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** Indicates whether IP address is captured during authorization consent capture (`true`) or not (`false`). The default value is `false`.

### authorizationCaptureLocation

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** Indicates whether location information is captured during authorization consent capture (`true`) or not (`false`). The default value is `false`.

### authorizationCustomSharing

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** Indicates whether custom sharing is enabled for authorization consent records (`true`) or not (`false`). The default value is `false`.

### authorizationCustomSharingPCU

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** Indicates whether custom sharing for authorization consent records uses permission-based access control (`true`) or not (`false`). The default value is `false`.

### authorizationLockingAndVersioning

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** Indicates whether locking and versioning is enabled for authorization consent records (`true`) or not (`false`). The default value is `false`.

### enableConfigurableUserPIIActive

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** Indicates whether configurable user PII (Personally Identifiable Information) classification is active (`true`) or not (`false`). The default value is `false`.

### enableConsentAuditTrail

- **Type:** boolean
- **Required:** No
- **Description:** Reserved for future use.

### enableConsentEventStream

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Allows orgs to stream consent changes to the party data model via platform events. This field has a default value of `false`.

### enableDefaultMetadataValues

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether a default data sensitivity value is applied to all contacts, leads, person accounts, and users (`true`) or not (`false`). This field has a default value of `false`.

### enableIgnoreAssetFileDelError

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Data Management policies delete parent records even when deleting a related asset file fails (`true`) or not (`false`). Asset files that other objects reference aren't deleted, but their parent records are. The default value is `false`.

### enablePCBypassErrors

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Data Management policies ignore job errors and bypass automations (`true`) or not (`false`). When errors are ignored, the job session continues to the next object in the policy instead of stopping. When automations are bypassed, the job session doesn't trigger field updates, validation rules, or other record actions. Ignoring errors can cause accidental data loss or modification. The default value is `false`.

### enablePCBypassPreviewValidation

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether publishing or running a Data Management policy skips acknowledging the results of its preview (`true`) or not (`false`). Previewing policies is recommended so you understand their full impact. The default value is `false`.

### enablePCDeleteRetainedData

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a daily job automatically removes expired records, files, and attachments from the retention store (`true`) or not (`false`). Data expires when the retention period set when it was copied into the store has passed. Available only when Privacy Center retention is enabled. The default value is `false`.

### enablePCProcessedRecordIds

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the IDs of records processed by privacy jobs are saved to a CSV file (`true`) or not (`false`). The file can be downloaded from the related tab of the Privacy Job Session. The default value is `false`.

### enableSalesforceArchive

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** Indicates whether Salesforce Archive is enabled for privacy-related data archival (`true`) or not (`false`). The default value is `false`.

### permissionSetOverride

- **Type:** string
- **Required:** No
- **Description:** The API name of a session-based permission set that's assigned to policy execution users when Data Management policies run. Use it to bypass triggers or validation rules. The permission set can contain only the custom permission configured on the triggers or validation rules to bypass. Permission set assignment must also be enabled at the policy level.

### useUmaDefaultConsentRecs

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 58.0
- **Description:** Indicates whether a Preference Manager setup in Privacy Center uses default Marketing Cloud consent parameters and features. This field has a default value of `false`.

## Declarative Metadata Sample Definition

The following is an example of a PrivacySettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<PrivacySettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableDefaultMetadataValues>false</enableDefaultMetadataValues>
</PrivacySettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Privacy</members>
        <name>Settings</name>
    </types>
    <version>47.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

