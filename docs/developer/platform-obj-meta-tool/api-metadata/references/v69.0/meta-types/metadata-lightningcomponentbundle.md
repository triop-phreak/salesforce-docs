---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5467ebfc78920cdad3aac8357d992e404b496d90327c3a58aea2175fbabb519
title: LightningComponentBundle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-lightningcomponentbundle.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-lightningcomponentbundle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3cb8aaaa1554faf972e5f6dc5ef02c93c7180a4f7f013a1039ed6a008b432b39
products:
  - Salesforce Platform
---
# LightningComponentBundle

Represents a Lightning web component bundle. A bundle contains Lightning web component resources.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Special Access Rules

LightningComponentBundle components can be created only in orgs with defined namespaces.

As of Summer ’20 and later, only your Salesforce org's internal users can access this type.

For more information on packaging a Lightning web component bundle, see the [Second-Generation Managed Packaging Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/packaging_packageable_components.htm#mdc_lightning_component).

## Fields

### ai

- **Type:** base64Binary
- **Required:** No
- **Description:** An internal AI description of the Lightning web component. This description is supported only in orgs that have [Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_overview.htm) enabled. This description enables Agentforce to analyze the component for inclusion in agent-generated Lightning pages. For more information, see [Configure a Component for Use in Setup with Agentforce](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-agentforce.html).

```
<ai>
    <description>AI component description Example: The component enables users to add and style text content for dashboards, supporting features such as hyperlinks, bullet points, and text alignment. Ideal for adding formatted text sections such as instructions</description>
    <property name="prop1" aiDescription="AI description for prop1"/>
    <property name="prop2" aiDescription="AI description for prop2"/>
</ai>
```

Available in API version 66.0 and later.

### apiVersion

- **Type:** double
- **Required:** No
- **Description:** A double value that binds the component to a Salesforce API version.

### capabilities

- **Type:** [Capabilities](#capabilities-type)
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** A list of capabilities. A capability is something that a component can do, as opposed to a target, which defines where you can use a component.

### description

- **Type:** string
- **Required:** No
- **Description:** A user-facing description of the Lightning web component. This description appears in list views, like the list of Lightning Components in Setup, and as a tooltip in the builders like Lightning App Builder and Experience Builder.

### isExplicitImport

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether imports between files are done explicitly by the developer (`true`) or implicitly by the framework (`false`).

### isExposed

- **Type:** boolean
- **Required:** No
- **Description:** If `true`, the component is available to other namespaces. If `true` and a `targets` value is also provided, the component is available to Salesforce builders such as Lightning App Builder and Experience Builder. If `false`, the component isn't available to builders and other namespaces.

### lwcResources

- **Type:** [LwcResources](#lwcresources-type)
- **Required:** No
- **Description:** A list of resources inside a bundle.

### masterLabel

- **Type:** string
- **Required:** No
- **Description:** The component title that appears in the list view.

### runtimeNamespace

- **Type:** string
- **Required:** No

### targetConfigs

- **Type:** base64Binary
- **Required:** No
- **Description:** Configurations for each target. Each target is a Lightning page type. For example, this configuration allows a Lightning web component to be used on a Contact record page in Lightning App Builder.

```
<targetConfigs>
    <targetConfig targets="lightning__RecordPage">
        <objects>
            <object>Contact</object>
        </objects>
    </targetConfig>
</targetConfigs>
```

### targets

- **Type:** [Targets](#targets-type)
- **Required:** No
- **Description:** A list of targets where the Lightning web component can be used, such as in Lightning App Builder or Experience Builder sites.

## Capabilities Type

Represents a list of capabilities. A capability is something that a component can do, as opposed to a target, which defines where you can use a component. For more information, see [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/guide/reference-configuration-tags.html).

### Version

Introduced in API version 48.0.

### Fields

#### capability

- **Type:** string (enumeration of type string)[]
- **Required:** No
- **Description:** Specifies something that a component can do.
- **Possible values:**
  - **lightningCommunity__RelaxedCSP**
  - **lightning__dynamicComponent**
  - **lightning__ServerRenderable**
  - **lightning__ServerRenderableWithHydration**
  - **lightning__ServiceCloudVoiceToolkitApi**

## LwcResource Type

Represents a resource inside a LightningComponentBundle.

### Fields

#### filePath

- **Type:** string
- **Required:** Yes
- **Description:** Required. The file path of a resource.

#### source

- **Type:** base64Binary
- **Required:** Yes
- **Description:** Required. The content of a resource.

## LwcResources Type

Represents a list of resources inside a LightningComponentBundle.

### Fields

#### lwcResource

- **Type:** [LwcResource[]](#lwcresource-type)
- **Required:** No
- **Description:** A resource inside a LightningComponentBundle.

## Targets Type

Represents a list of supported containers for a Lightning web component. For more information, see [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/guide/reference-configuration-tags.html).

### Fields

#### target

- **Type:** string[]
- **Required:** No
- **Description:** Specifies the type of Lightning page the component can be added to in the builders, such as in Lightning App Builder, Experience Builder, Flow Builder, or Document Builder.

For valid values, see [XML Configuration File Elements: target](https://developer.salesforce.com/docs/platform/lwc/guide/reference-configuration-tags.html#target).

## Declarative Metadata Sample Definition

This `package.xml` file retrieves all the LightningComponentBundle components in an org.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>LightningComponentBundle</name>
    </types>
    <version>45.0</version>
</Package>
```

In the retrieved `zip` file, each Lightning web component is nested under an `lwc` folder.

This example shows the directory structure in the zip file of one component with a name of `hello`.

```
lwc
    hello
        hello.html
        hello.js
        hello.js-meta.xml
```

Here are the contents of the files in the `hello` directory.

Content of `hello.html`:

```
<template>

    <lightning-card title="Hello" icon-name="custom:custom14">
        <div class="slds-m-around_medium">
            Hello, {greeting}!
        </div>
    </lightning-card>

</template>
```

Content of `hello.js`:

```
import { LightningElement } from 'lwc';

export default class Hello extends LightningElement {
    greeting = 'World';
}
```

Content of `hello.js-meta.xml`.

```
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>45.0</apiVersion>
    <isExposed>true</isExposed>
    <targets>
        <target>lightning__AppPage</target>
        <target>lightning__RecordPage</target>
        <target>lightning__HomePage</target>
    </targets>
</LightningComponentBundle>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

