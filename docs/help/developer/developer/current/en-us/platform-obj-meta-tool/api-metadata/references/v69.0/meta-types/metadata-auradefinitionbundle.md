---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57b2307cc025a81bf404e282d354557abf347bae9b15e61ead15699bb61d5c33
title: AuraDefinitionBundle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-auradefinitionbundle.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-auradefinitionbundle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18422f056f212dd163a0e39dd0893849452366dbc53324a837c60fe760c481c4
products:
  - Salesforce Platform
---

# AuraDefinitionBundle

Represents an Aura definition bundle. A bundle contains an Aura definition, such as an Aura component, and its related resources, such as a JavaScript controller. The definition can be a component, application, event, interface, or a tokens collection.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

An AuraDefinitionBundle component is a folder that contains definition files. Unlike most other metadata components, an AuraDefinitionBundle component isn’t a single file, it’s a collection of files. Each file represents a resource in a bundle, such as markup, applications, code files (including controllers and helpers), events, documentation, and interfaces. For example, this directory structure shows the hierarchy of the folders and files for two bundles: `bundle1` and `bundle2`.

```
aura
    bundle1
        bundle1.cmp
        bundle1Controller.js
    bundle2
        bundle2.app
        bundle2Controller.js
        bundle2.auradoc
```

Aura definition bundles must be under a top-level folder named `aura`. Each bundle must have its own subfolder under the `aura` folder. The name of each definition file must start with the bundle name.

A bundle doesn’t have a suffix. Definition files can have one of these suffixes:

| Suffix | Component Type |
| --- | --- |
| `.app` | Application |
| `.cmp` | Component |
| `.design` | Design |
| `.evt` | Event |
| `.intf` | Interface |
| `.js` | Controller, Helper, or Renderer |
| `.svg` | SVG image |
| `.css` | Style |
| `.auradoc` | Documentation |
| `.tokens` | Tokens collection |

Each bundle can have only one file each with a suffix of `.app`, `.cmp`, `.design`, `.evt`, `.intf`, or `.tokens`.

## Version

Introduced in API version 32.0.

Design and SVG components are available in API version 33.0 and later.

In API version 45.0 and later, there are two types of Lightning component: Aura components and Lightning web components. This metadata type describes an Aura component.

## Special Access Rules

Definitions can be created only in organizations with defined namespaces.

## Fields

### apiVersion

- **Type:** double
- **Required:** No
- **Introduced:** API version 35.0
- **Description:** The API version for this definition bundle. When you create an Aura bundle, you can specify the API version to save it with.

### auraDefinitions

- **Type:** [AuraDefinitions](#auradefinitions-type)
- **Required:** No
- **Description:** Reserved for internal use.

### controllerContent

- **Type:** base64Binary
- **Required:** No
- **Description:** The content of a JavaScript client-side controller.

### description

- **Type:** string
- **Required:** No
- **Introduced:** API version 35.0
- **Description:** The specification of the Aura bundle.

### designContent

- **Type:** base64Binary
- **Required:** No
- **Description:** The content of a design definition. Only valid inside a component bundle.

### documentationContent

- **Type:** base64Binary
- **Required:** No
- **Description:** The content of a documentation definition.

### helperContent

- **Type:** base64Binary
- **Required:** No
- **Description:** The content of a JavaScript helper.

### markup

- **Type:** base64Binary
- **Required:** No
- **Description:** The content of the markup for a definition.

### modelContent

- **Type:** base64Binary
- **Required:** No
- **Description:** Deprecated. Do not use.

### packageVersions

- **Type:** [PackageVersion[]](./metadata-apexclass.md#packageversion-type)
- **Required:** No
- **Introduced:** API version 35.0
- **Description:** The list of installed managed package versions that this Aura definition bundle references.

### rendererContent

- **Type:** base64Binary
- **Required:** No
- **Description:** The content of a JavaScript client-side renderer.

### styleContent

- **Type:** base64Binary
- **Required:** No
- **Description:** The CSS for the definition.

### SVGContent

- **Type:** base64Binary
- **Required:** No
- **Description:** The SVG image for the definition.

### testsuiteContent

- **Type:** base64Binary
- **Required:** No
- **Description:** Reserved for internal use.

### type

- **Type:** AuraBundleType (enumeration of type string)
- **Required:** No
- **Description:** The definition type.
- **Possible values:**
  - **Application**
  - **Component**
  - **Event**
  - **Interface**
  - **Tokens**

## AuraDefinition Type

### Fields

#### defType

- **Type:** string
- **Required:** Yes

#### source

- **Type:** base64Binary
- **Required:** Yes

## AuraDefinitions Type

### Fields

#### auraDefinition

- **Type:** [AuraDefinition[]](#auradefinition-type)
- **Required:** No

## Declarative Metadata Sample Definition

This example shows the directory structure of an AuraDefinitionBundle component.

```
aura
    sampleCmp
        sampleCmp.cmp
        sampleCmpController.js
```

The following samples show the contents of the metadata definition files that correspond to the sample `aura` directory.

Content of `sampleCmp.cmp`:

```
<aura:component>
    <aura:attribute name="val1" type="String" default="Value"/>
    <aura:attribute name="val2" type="String" />
    <aura:handler name="init" value="{!this}" action="{!c.myAction}"/>
        <ui:outputText value='Hello world!'/>
        <ui:outputText value='{!v.val1}'/>
        <ui:outputText value='{!v.val2}'/>
</aura:component>
```

Content of `sampleCmpController.js`:

```
({  
  myAction : function(component) {
    component.set('v.val1','Value1');
    component.set('v.val2','Value2');
  }
})
```

This `package.xml` references the definitions of all Lightning components that are present in the `sampleCmp` bundle.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>sampleCmp</members>
        <name>AuraDefinitionBundle</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

