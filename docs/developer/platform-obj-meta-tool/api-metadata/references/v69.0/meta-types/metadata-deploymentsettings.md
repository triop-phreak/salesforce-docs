---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7091864e93cc6c4afc4c4d527aad37f4569dc67b0473199ca5769ce703baa08d
title: DeploymentSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-deploymentsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-deploymentsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d16d93626b8f9f91186991b883a033a8a99bc5470acaf03de41570fd9080267
products:
  - Salesforce Platform
---

# DeploymentSettings

Represents the settings affecting how deployments behave in the org.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

DeploymentSettings values are stored in the `Deployment.settings` file in the `settings` directory. The `.settings` files are different from other named components, because there is only one settings file for each settings component.

## Version

Introduced in API version 47.0.

## Fields

### doesSkipAsyncApexValidation

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether deployments from this org skip asynchronous Apex validations (`true`) or not (`false`). The default value is `true`.

Set this field to `false` when an Apex class in the package you’re deploying is used by an Apex batch job that could run during the deployment. The deployment of a package containing an Apex class that is used by a running batch job fails without validation.

## Declarative Metadata Sample Definition

The following is an example of a DeploymentSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<DeploymentSettings xmlns="http://soap.sforce.com/2006/04/metadata">
   <doesSkipAsyncApexValidation>true</doesSkipAsyncApexValidation>
</DeploymentSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
   <types>
      <members>Deployment</members>
      <name>Settings</name>
   </types>
   <version>47.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

