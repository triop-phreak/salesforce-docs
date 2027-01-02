---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4dece9006874c5917ffacf69374c18f15a59805c8bf183a501fb8fafa3668a4e
title: LightningOutApp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-lightningoutapp.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-lightningoutapp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b0a518e7a434c8ca0eacf28eb8d42cddfb8ad3e2bb8f3b4543ce5221f7c8d78
products:
  - Salesforce Platform
---
# LightningOutApp

Represents a Lightning Out app configuration that defines the settings and properties for embedding Lightning components on external web pages, including the application name, allowed domains, associated components, and runtime options.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

LightningOutApp components are stored in the **lightningOutApps** directory. Files use the **.lightningOutApp** file extension.

## Fields

### allowedDomains

- **Type:** AllowedDomains
- **Required:** No
- **Description:** The host domains that are allowed to embed this app. Each domain is a full http or https origin, such as https://example.com. Wildcards and paths aren't supported.

### applicationName

- **Type:** string
- **Required:** Yes
- **Description:** The display name of the Lightning Out app. It doesn't need to be unique. The unique API name of the app is its fullName.

### components

- **Type:** Components
- **Required:** No
- **Description:** The Lightning components that this app exposes. Each component must exist in the org, and Lightning web components must be exposed.

### isEnabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates whether this LightningOutApp is active and available for use when true.

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is protected (true) or unprotected (false). Protected components in a managed package can't be referenced by subscriber org customizations.

### runtime

- **Type:** LightningOutAppRuntimeType
- **Required:** No
- **Description:** The runtime the app uses. Valid values are LWR_CORE and CLWR.

### sites

- **Type:** [LightningOutAppSite[]](#lightningoutappsite-type)
- **Required:** No
- **Introduced:** API version 69.0
- **Description:** Links the app to an Experience Cloud site. Available in API version 69.0 and later, and only for sites that use the Lightning Out (LWR) or Build Your Own (LWR) template. Set runtime to CLWR to use this field. An app can link to one site, so specify a single LightningOutAppSite. A new link to an inactive site is rejected. Deploying an app without this field removes the app's existing site link when runtime isn't CLWR, at any API version, and when runtime is CLWR at API version 69.0 or later. Changing the link doesn't publish the site.

## LightningOutAppSite Type

Represents the Experience Cloud site that a LightningOutApp links to. Available in API version 69.0 and later.

### Fields

#### siteName

- **Type:** string
- **Required:** Yes
- **Description:** The network name of the Experience Cloud site. This field is required, and blank values are rejected.

## Declarative Metadata Sample Definition

This is an example of this component stored in the `MyLightningOutApp.lightningOutApp` file.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningOutApp xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>MyLightningOutApp</fullName>
    <applicationName>ApplicationName</applicationName>
    <isEnabled>false</isEnabled>
    <!-- <isProtected>false</isProtected> -->
    <runtime>CLWR</runtime>
    <sites>
        <siteName>my_lo_site</siteName>
    </sites>
</LightningOutApp>
```

This is a package.xml manifest example of this component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>LightningOutApp</name>
    </types>
    <version>XX.0</version>
</Package>
```

