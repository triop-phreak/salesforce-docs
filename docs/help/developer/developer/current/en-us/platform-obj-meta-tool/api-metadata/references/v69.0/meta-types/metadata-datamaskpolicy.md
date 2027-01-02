---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3ae05ada38a5cbb84a5c778284d13f3ecd5e6e8728f849f5a68d652b4f2c674
title: DataMaskPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-datamaskpolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-datamaskpolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 602c1f1badcf01e10a744b7ee9a3ee07039c5cfd380ba7d34502cb5bb046811d
products:
  - Salesforce Platform
---

# DataMaskPolicy

Represents a masking policy for use with Data Mask & Seed.

Use this metadata type to deploy and manage masking policies as org metadata, enabling programmatic configuration without the Setup UI. Use this metadata type when:

- You want to version-control your policies, promote them through a release pipeline, or consistently copy the same set of policies across many orgs or sandboxes.
- You're running automated operations, such as CI or CD pipelines or agentic AI tools, that create and manage masking policies without the Setup UI.

Use the Data Mask & Seed Setup UI to set the scheduled start time (`ScheduledStart`), view when a policy last ran (`LastRunDate`), run masking jobs, and monitor masking jobs. These tasks aren't available by using Metadata API. The API manages the policy definition and run frequency. Use the Setup UI for scheduling, execution, and run history.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### activeRevision

- **Type:** string
- **Required:** No

### defaultRecordsPerObject

- **Type:** int
- **Required:** No

### description

- **Type:** string
- **Required:** No
- **Description:** Optional. A description of the masking policy.

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is protected (true) or unprotected (false). Protected components in a managed package can't be referenced by subscriber org customizations.

### isSnapshotCopy

- **Type:** boolean
- **Required:** No

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The master label for the masking policy.

### lastRunDate

- **Type:** dateTime
- **Required:** No

### locale

- **Type:** DataMaskLocale (enumeration of type string)
- **Required:** No
- **Description:** Optional. The locale to apply for generating locale-specific masking data. If a value is omitted, the policy’s default locale value is `en_US` (U.S. English).

### policySnapshot

- **Type:** string
- **Required:** No

### policyType

- **Type:** DataMaskPolicyType (enumeration of type string)
- **Required:** Yes

### runFrequency

- **Type:** DataMaskRunFrequency (enumeration of type string)
- **Required:** No
- **Description:** Optional. The frequency at which the masking job runs. If a value is omitted, the policy has no scheduled run frequency and must be triggered manually from Setup or the Connect API.

### runOnRefresh

- **Type:** boolean
- **Required:** No
- **Description:** Optional. Indicates whether or not the masking policy runs automatically when a sandbox is either created or refreshed.

### scheduledStart

- **Type:** dateTime
- **Required:** No

## Declarative Metadata Sample Definition

The following is an example of a DataMaskPolicy component.

```
<?xml version="1.0" encoding="UTF-8"?>
<DataMaskPolicy xmlns="http://soap.sforce.com/2006/04/metadata">
    <label>Sample Data Mask Policy</label>
    <description>This policy executes weekly to mask standard fields.</description>
    <runFrequency>weekly</runFrequency>
    <runOnRefresh>true</runOnRefresh>
</DataMaskPolicy>
```

This example runs the masking policy automatically on sandbox refresh, so sandbox data is masked and free of personally identifiable information (PII) as soon as the sandbox is created or refreshed.

Include DataMaskPolicy components in your `package.xml` manifest file when deploying with the Salesforce CLI. This `package.xml` manifest deploys the `Sample_Data_Mask_Policy` component.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Sample_Data_Mask_Policy</members>
        <name>DataMaskPolicy</name>
    </types>
    <version>61.0</version>
</Package>
```

## Prerequisites

Before deploying DataMaskPolicy components, confirm these prerequisites.

- Salesforce CLI installed and authenticated to your org
- Familiarity with Metadata API, the `sf deploy metadata` CLI command, or both
- A target sandbox for testing
 > **Note:** The Data Mask & Seed app is available for production orgs and sandboxes. Run masking jobs on sandboxes only, not in production orgs.
- The required permissions described in Special Access Rules
- API version 68.0 or later

## File Suffix and Directory Location

DataMaskPolicy components have the suffix `.dataMaskPolicy` and are stored in the `dataMaskPolicies` folder.

## Version

Introduced in API version 61.0.

## Special Access Rules

Before deploying DataMaskPolicy components, your Salesforce admin must configure these permissions. If you don't have admin access, work with your admin.

**Production org requirements:**

- The org must have the Salesforce Data Mask license.

**User requirements:**

- The user must be assigned the `DataMaskAndSeedUserPsl` permission set license (PSL).
- The user must be assigned the `DataMaskAndSeedUser` permission set.
  - Assign the `DataMaskAndSeedUserPsl` PSL before assigning the `DataMaskAndSeedUser` permission set. The permission set requires the PSL to be in place first.

**note:** Server-side validation and access controls enforce all business rules across all access paths, including Metadata API.

## Troubleshooting

- **Deploying a `runOnRefresh` policy to a production org**: DataMaskPolicy components with `runOnRefresh` set to `true` deploy successfully to production orgs, but the masking job never runs in production. Masking executes only when a sandbox is created or refreshed. Production data is never masked. To run a masking job or set a recurring schedule, use a sandbox.
- **Missing permissions**: If required permissions are missing, you'll receive an insufficient-access error, or the Data Mask management screens won't be available. Confirm that both the org and the user have the permissions listed in Special Access Rules.
- **Run frequency and scheduled start time**: Valid values for `runFrequency` are `once`, `daily`, `weekly`, and `monthly`. A recurring frequency requires a scheduled start time to execute. Set the scheduled start time in the Data Mask & Seed Setup UI. The `ScheduledStart` field isn't configurable by using Metadata API. A recurring schedule runs only in a sandbox, not in a production org.

## Versioning and Compatibility

- DataMaskPolicy is available starting in API version 61.0. DataMaskSettings is available starting in API version 67.0. If your client uses an API version below the minimum required version for either type, that metadata type isn't visible. You can neither retrieve it nor deploy it.
- The two metadata types were introduced in different releases and work independently. If your use case requires masking policies that generate locale-specific masking data, API version 68.0 is required.
- If the production org's release doesn't include the metadata type, the deployment is rejected as an unknown or unsupported metadata type. Target an API version at or above the minimum required version, and confirm the org is on a release that supports the type.

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

