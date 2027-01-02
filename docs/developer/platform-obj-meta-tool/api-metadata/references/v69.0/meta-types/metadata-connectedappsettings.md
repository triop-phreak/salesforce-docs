---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02728840f5da92d78699a6889f041b53aea79279d78b875ba67ca2576fa34f23
title: ConnectedAppSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-connectedappsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-connectedappsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b71bd252cbb53c20956693848e3317f1d9c731562bb76217de0e266c34e9530
products:
  - Salesforce Platform
---

# ConnectedAppSettings

Represents settings for connected apps.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ConnectedAppSettings values are stored in a single file named `ConnectedApp.settings` in the `settings` directory. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 47.0.

## Fields

### enableAdminApprovedAppsOnly

- **Type:** boolean
- **Required:** No
- **Description:** If `false` (default), any connected app can call the Salesforce API. If `true`, only apps that have been approved or installed by the admin can call the Salesforce API. To access this field, you must contact Salesforce Customer Support to enable API Access Control.

### enableAdminApprovedAppsOnlyForExternalUser

- **Type:** boolean
- **Required:** No
- **Description:** If `false` (default), authenticated customers or partners can use any unblocked connected app to access the Salesforce API. If `true`, authenticated customers and partners can’t access the Salesforce API unless they use a connected app that is installed in the org and unblocked. Install and unblock connected apps on the Connected Apps OAuth Usage page. To access this field, you must contact Salesforce Customer Support to enable API Access Control.

### enableSkipUserProvisioningWizardWelcomePage

- **Type:** boolean
- **Required:** No
- **Description:** If `false` (default), the User Provisioning Wizard Welcome page shows up when you access the wizard. To skip the welcome page in the future, you can select **Do not show me this next time**. If `true`, the Welcome page doesn’t show up the next time that you access the wizard.

## Declarative Metadata Sample Definition

The following is an example of a ConnectedAppSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ConnectedAppSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableAdminApprovedAppsOnly>false</enableAdminApprovedAppsOnly>
    <enableAdminApprovedAppsOnlyForExternalUser>false</enableAdminApprovedAppsOnlyForExternalUser>
    <enableSkipUserProvisioningWizardWelcomePage>true</enableSkipUserProvisioningWizardWelcomePage>
</ConnectedAppSettings>
```

The following is an example `package.xml` manifest that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>ConnectedApp</members>
        <name>Settings</name>
    </types>
    <version>47.0</version>
</Package>
```

