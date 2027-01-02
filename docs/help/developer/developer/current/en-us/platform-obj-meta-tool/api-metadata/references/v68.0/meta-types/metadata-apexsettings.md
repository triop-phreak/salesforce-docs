---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 89f2084addc2a32c3472e806e371222baa16606d17795edce5119cece8a2dd9d
title: ApexSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-apexsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-apexsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55490c436ed565cf11373b3545d7bdf90c871e70420be55777439986a312372d
products:
  - Salesforce Platform
---
# ApexSettings

Represents Apex-related org settings.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ApexSettings values are stored in the `Apex.settings` file in the `settings` directory of the corresponding package directory. The `.settings` files are different from other named components, because there’s only one settings file for each settings component.

## Version

Introduced in API version 47.0.

## Fields

### asyncApexExecutionsOverride

- **Type:** int
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Use this field to specify an override value that is less than the licensed rolling 24-hour asynchronous Apex job limit. The org defaults to the licensed asynchronous limit if the override is `0`, `null`, or omitted. Applicable to only nonproduction orgs, including sandboxes, scratch orgs, and Developer Edition orgs. Used for testing elastic processing behavior. See [Elastic Limits for Asynchronous Apex Jobs (Beta)](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_limits_elastic_limits.htm).

### defaultQueueableDelay

- **Type:** int
- **Required:** No
- **Description:** Indicates the admin-controlled minimum delay (in seconds) that applies to all enqueued jobs that were scheduled without a delay parameter. The minimum delay is one second and the maximum is 600 seconds. The default behavior, when the setting is omitted, is no delay in scheduling enqueued jobs.

### enableAggregateCodeCoverageOnly

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether aggregate (not detailed) totals are tracked for Apex test coverage data (`true`) or not (`false`). The default value is `false`.

### enableApexAccessRightsPref

- **Type:** boolean
- **Required:** No
- **Description:** Deprecated.

### enableApexApprovalLockUnlock

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether approval process lock and unlock operations from Apex code are allowed (`true`) or not (`false`). The default value is `false`.

### enableApexCtrlImplicitWithSharingPref

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Use `with sharing` for `@AuraEnabled` Apex Controllers with Implicit Sharing critical update is activated (`true`) or not (`false`). For more details, see the [Winter ’20 Release Notes](http://releasenotes.docs.salesforce.com/en-us/winter20/release-notes/rn_lc_apex_with_sharing_cruc.htm).

### enableApexPropertyGetterPref

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Enforce Access Modifiers on Apex Properties in Lightning Component Markup critical update is activated (`true`) or not (`false`). For more details, see the [Winter ’20 Release Notes](http://releasenotes.docs.salesforce.com/en-us/winter20/release-notes/rn_lc_enforce_prop_modifiers_cruc.htm).

### enableAsyncApexElasticExecutions

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** Indicates whether the [Use elastic limits for asynchronous Apex jobs (Beta)](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_limits_elastic_limits.htm) setting is enabled (`true`) or not (`false`). The default value is `false`.

### enableAuraApexCtrlAuthUserAccessCheckPref

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Restrict Access to `@AuraEnabled` Apex Methods for Authenticated Users Based on User Profile critical update is activated (`true`) or not (`false`). For more details, see the [Winter ’20 Release Notes](http://releasenotes.docs.salesforce.com/en-us/winter20/release-notes/rn_lc_restrict_apex_authenticated_users.htm).

### enableAuraApexCtrlGuestUserAccessCheckPref

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Restrict Access to `@AuraEnabled` Apex Methods for Guest and Portal Users Based on User Profile critical update is activated (`true`) or not (`false`). For more details, see the [Winter ’20 Release Notes](http://releasenotes.docs.salesforce.com/en-us/winter20/release-notes/rn_lc_restrict_apex_guest_users.htm).

### enableBlockPackagedApexExecAnon

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** Indicates whether the [Block Apex Anonymous Code Execution from Managed Packages](https://help.salesforce.com/s/articleView?id=release-notes.rn_apex_block_exec_anon_ru.htm&release=264&type=5) release update is enabled (`true`) or not (`false`). The default value is `false`.

### enableCompileOnDeploy

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Apex code is automatically recompiled (`true`) or not (`false`). When set to `true`, code is recompiled before completing a metadata deployment, change set deployment, package installation, or package upgrade. For production orgs and full sandboxes, the default value is `true`. For all other orgs, the default value is `false`.

**note:** This setting can’t be disabled in production orgs.

### enableDebugLogsDuringDeployment

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether debug logs are enabled during metadata deployment (`true`) or not (`false`), in conjunction with an active debug log trace flag. If this setting is `true` but the trace flag is not active, debug logs are not enabled during metadata deployment. The default value is `false`.

**note:** Enabling the debug log in the `DebuggingHeader` overrides this setting.

### enableDisableParallelApexTesting

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Apex tests are serially executed (`true`) or not (`false`). The default value is `false`.

**note:** Even when parallel testing is enabled by setting this value to `false` , tests that are run during deployments are always run serially.

### enableEnforceSummer26ApexHeapLimit

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a nonproduction org is restricted to the lower Summer ’26 Apex heap limits (`true`) or not (`false`). The default value is `false`. This setting is available only in Winter ’27. In Spring ’27, the higher Apex heap limits are enforced globally regardless of the setting status. For more details, see [Handle Larger Datasets with Increased Apex Heap Limits](https://help.salesforce.com/s/articleView?id=release-notes.rn_apex_heap_limit.htm&release=264&type=5). Available in API version 68.0.

### enableGaplessTestAutoNum

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether autonumbering gaps are prevented by Apex test executions not incrementing autonumber fields for non-test records (`true`) or not (`false`). The default value is `true`.

### enableMngdCtrlActionAccessPref

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Disable Access to Non-global Apex Controller Methods in Managed Packages critical update is activated (`true`) or not (`false`). For more details, see the [Winter ’20 Release Notes](http://releasenotes.docs.salesforce.com/en-us/winter20/release-notes/rn_lc_apex_methods_packages_cruc.htm).

### enableNonCertifiedApexMdCrud

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Apex classes can access metadata, public or protected, through classes in the `Metadata` namespace (`true`) or not (`false`). The default value is `false`.

### enableRestrictCommunityExecAnon

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether guest users are restricted from executing anonymous Apex. The restriction applies regardless of whether the `Author Apex` permission is set. The default value is `true`.

### enableSecureNoArgConstructorPref

- **Type:** boolean
- **Required:** No
- **Description:** Not used. Critical update is automatically enforced. See [Restrict Reflective Access to Non-Global Constructors in Packages (Critical Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_apex_publicConstructorsInMgdPackages.htm&release=224).

### enableTestSetupSkipTestResults

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** Indicates whether Apex test results are generated for @TestSetup methods (`false`) or not (`true`).

## Declarative Metadata Sample Definition

The following is an example of ApexSettings components.

```
<?xml version="1.0" encoding="UTF-8"?>
<ApexSettings xmlns="http://soap.sforce.com/2006/04/metadata">
   <enableDisableParallelApexTesting>true</enableDisableParallelApexTesting>
</ApexSettings>
```

The following is an example `package.xml` manifest that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Apex</members>
        <name>Settings</name>
    </types>
    <version>47.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

