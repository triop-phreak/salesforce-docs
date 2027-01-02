---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e25c0524d9561ac696997d669c2836f19c1a983f7a8e794067578aca4374e4d8
title: ExternalClientApplication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-externalclientapplication.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-externalclientapplication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52834ad0b5bdfd9c5bac092abe603358aa3c4ac95c1d6b7bbd807bb779646043
products:
  - Salesforce Platform
---

# ExternalClientApplication

Represents the header file for an external client application configuration.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ExternalClientApplication components have the suffix `.eca` and are stored in the `externalClientApps` folder.

## Version

Introduced in API version 59.0.

## Special Access Rules

Access to the ExternalClientApplication type requires orgs to enable the Opt in to External Client Apps permission in Setup.

## Fields

### contactEmail

- **Type:** string
- **Required:** No
- **Description:** The email address that Salesforce uses to contact the external client app admin for the subscriber org.

### contactPhone

- **Type:** string
- **Required:** No
- **Description:** The phone number that Salesforce uses to contact the external client app admin for the subscriber org.

### description

- **Type:** string
- **Required:** No
- **Description:** A description for the app.

### distributionState

- **Type:** ExtlClntAppDistState (enumeration of type string)
- **Required:** No
- **Description:** The distribution state of an external client app.

Values are:
- **Possible values:**
  - **AutoInstalled** — . For internal use only.
  - **Local** — .
  - **Managed** — . For internal use only.
  - **Packaged** — .

### iconUrl

- **Type:** string
- **Required:** No
- **Description:** The URL for the icon image.

### infoUrl

- **Type:** string
- **Required:** No
- **Description:** Reserved for future use.

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** A package construct that developers use to control the visibility of components in subscriber orgs. Default is false.

### label

- **Type:** string
- **Required:** No
- **Description:** The label for the external client app.

### logoUrl

- **Type:** string
- **Required:** No
- **Description:** The URL for the logo image.

### managedType

- **Type:** ExtlClntAppManagedType (enumeration of type string)
- **Required:** No
- **Description:** For internal use only.

### orgScopedExternalApp

- **Type:** string
- **Required:** No
- **Description:** A unique ID consisting of the org ID and the name of this external client app. Either defined by the developer or auto-generated during the first deployment. The expected value uses this format: `[Organization_ID]`:`[External Client App Name]`.

## Declarative Metadata Sample Definition

This example shows an ExternalClientApplication component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ExternalClientApplication xmlns="http://soap.sforce.com/2006/04/metadata">
    <contactEmail>johndoe@example.com</contactEmail>
    <description>Test external client app</description>
    <distributionState>Local</distributionState>
    <iconUrl>https://icon.example.com</iconUrl>
    <infoUrl>https://info.example.com</infoUrl>
    <logoUrl>https://logo.example.com</logoUrl>
    <label>myeca</label>
    <isProtected>false</isProtected>
    <orgScopedExternalApp>Org_ID:External_Client_App_Name</orgScopedExternalApp> 
</ExternalClientApplication>
```

This example `package.xml` references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ExternalClientApplication</name>
    </types>
    <types>
        <members>*</members>
        <name>ExtlClntAppOauthSettings</name>
    </types>
    <types>
        <members>*</members>
        <name>ExtlClntAppGlobalOauthSettings</name>
    </types>
    <types>
        <members>*</members>
        <name>ExtlClntAppOauthConfigurablePolicies</name>
    </types>
    <types>
        <members>*</members>
        <name>ExtlClntAppConfigurablePolicies</name>
    </types>
    <version>60.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

