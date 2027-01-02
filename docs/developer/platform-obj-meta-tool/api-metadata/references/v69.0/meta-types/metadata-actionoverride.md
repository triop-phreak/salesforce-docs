---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 514b0e2df2d2258d167f24ba2c901fa285c98f255f253ed0b2b4a9572b1b95dd
title: ActionOverride
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-actionoverride.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-actionoverride.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ba5765f80868064d0dc5214d40f08a23dfd2bfc8e640a54e17f2578c743ee3b
products:
  - Salesforce Platform
---

# ActionOverride

Represents an action override on a standard or custom object. Use it to create, update, edit, or delete action overrides. You can access ActionOverride only by accessing its encompassing CustomObject.

## File Suffix and Directory Location

Action overrides are defined as part of a standard or custom object.

## Version

Action overrides are available in API version 18.0 and later. As of Summer ’13, action overrides can be applied to both standard and custom objects. Previously, action overrides only applied to custom objects.

## Fields

### actionName

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** Required. The possible values are the same as the actions you can override:
- **Possible values:**
  - **accept**
  - **clone**
  - **delete**
  - **edit**
  - **list**
  - **new**
  - **tab**
  - **view**

### comment

- **Type:** string
- **Required:** No
- **Description:** Any comments you want associated with the override.

### content

- **Type:** string
- **Required:** No
- **Description:** Set this field if `type` is set to `flexipage`, `lightningcomponent`, `scontrol`, or `visualforce`. It refers to the name of the Lightning page, Lightning component, s-control, or Visualforce page to use as the override. To reference installed components, use this format: `Component_namespace__Component_name`.

### formFactor

- **Type:** FormFactor (enumeration of type string)
- **Required:** No
- **Introduced:** API version 37.0
- **Description:** The size of the page being overridden.

If the `type` field is set to `flexipage`, set this field to `Large` to override the View action with a Lightning page in Lightning Experience.

The `Large` value represents the Lightning Experience desktop environment and is valid only for the `flexipage` and `lightningcomponent` types. The `Small` value represents the Salesforce mobile app on a phone or tablet. The `Medium` value is reserved for future use. The `null` value (which is the same as specifying no value) represents Salesforce Classic.

This field is part of the feature for creating and editing record pages in Lightning Experience.

Lightning component overrides return different `FormFactor` values depending on the API version used.

- In API version 41.0 and earlier, Lightning component overrides return only the `null` value (no value), representing the Salesforce Classic environment.
- In API version 42.0, if you specify different Lightning component overrides for Lightning Experience and mobile, one component is selected randomly for both overrides and its `FormFactor` value is returned. If there’s a conflict between Lightning components, and a Visualforce page override is also specified for Salesforce Classic, the Visualforce page takes precedence.
- In API version 43.0 and later, a Lightning component override for Lightning Experience returns the `Large` value and a Lightning component override for mobile returns the `Small` value, as expected.

### skipRecordTypeSelect

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 21.0
- **Description:** Set this field to `true` if you prefer that any new records created by this action override aren’t forwarded to the record type selection page. This field is only valid if the `actionName` is a “create” type (like `new`), and `type` is set to `visualforce`.

### type

- **Type:** [ActionOverrideType (enumeration of type string)](#actionoverridetype-type)
- **Required:** No
- **Description:** Required. Represents the type of action override. Valid values are described in ActionOverrideType.

## ActionOverrideType Type

ActionOverrideType is an enumeration of type string that defines which kind of action override to use. The valid values are:

- `default`—The override uses a custom override provided by an installed package. If there isn’t one available, the standard Salesforce behavior is used.
- `flexipage`—The override uses behavior from a Lightning page, and is only valid for the View action in Lightning Experience.
- `lightningcomponent`—The override uses behavior from a Lightning component.
- `scontrol`—The override uses behavior from an s-control.
- `standard`—The override uses regular Salesforce behavior.
- `visualforce`—The override uses behavior from a Visualforce page.

**note:** Existing s-controls can be used as overrides for Salesforce Classic under certain conditions. However, s-controls have been deprecated since the Spring ’09 release. We recommend using Visualforce pages instead.

**note:** Existing s-controls can be used as overrides for Salesforce Classic under certain conditions. However, s-controls have been deprecated since the Spring ’09 release. We recommend using Visualforce pages instead.

## Declarative Metadata Sample Definitions

You can define action overrides, as in these examples for the Edit action.

A Visualforce page override for Salesforce Classic:

```
<CustomObject xmlns="http://soap.sforce.com/2006/04/metadata">
    <actionOverrides>
        <actionName>edit</actionName>
        <type>visualforce</type>
        <content>myEditVFPage</content>
        <comment>This edit action is a lot safer.</comment>
     </actionOverrides>
</CustomObject
```

This example includes no value for FormFactor. Using no value is the same as using the `null` value, which represents Salesforce Classic.

A Lightning component override for Lightning Experience:

```
<CustomObject xmlns="http://soap.sforce.com/2006/04/metadata">
    <actionOverrides>
        <actionName>edit</actionName>
        <type>lightningcomponent</type>
        <content>myEditLightningComponent</content>
        <formFactor>Large</formFactor>
        <comment>This edit action is a lot safer.</comment>
     </actionOverrides>
</CustomObject>
```

A Lightning component override for the Salesforce mobile app:

```
<CustomObject xmlns="http://soap.sforce.com/2006/04/metadata">
    <actionOverrides>
        <actionName>edit</actionName>
        <type>lightningcomponent</type>
        <content>myEditLightningComponent</content>
        <formFactor>Small</formFactor>
        <comment>This edit action is a lot safer.</comment>
     </actionOverrides>
</CustomObject>
```

When overrides are included in a managed package, the overrides are represented as `default` type in the metadata. Calling retrieve() presents the following:

```
<CustomObject xmlns="http://soap.sforce.com/2006/04/metadata">
    <actionOverrides>
        <actionName>edit</actionName>
        <type>default</type>
     </actionOverrides>
</CustomObject>
```

If you subscribe to a managed package with default overrides, you can replace the default override behavior by editing the XML. For example, to replace the Visualforce page override with the Salesforce standard page for Salesforce Classic, use:

```
<CustomObject xmlns="http://soap.sforce.com/2006/04/metadata">
    <actionOverrides>
        <actionName>edit</actionName>
        <type>standard</type>
     </actionOverrides>
</CustomObject>
```

To set a Lightning page action override on the View standard button in Lightning Experience, use:

```
<CustomObject xmlns="http://soap.sforce.com/2006/04/metadata">
    <actionOverrides>
        <actionName>View</actionName>
        <content>myLightningPage</content>
        <formFactor>Large</formFactor>
        <type>flexipage</type>
    </actionOverrides>
</CustomObject>
```

## Usage

You can't delete ActionOverrides by deploying with `destructiveChange.xml`. To delete an ActionOverride, retrieve the CustomObject. In the definition file, find the `<ActionOverrides>` section, and remove the `<content>` row. Then, change the `<type>` value in that same section to `Default`. Do this for every override you want to reset. After making the changes, rezip the folder and deploy.

You can remove one override at a time each with its own deploy, or you can remove multiple overrides in a single deploy. However, we recommend that you do a fresh retrieve every time you want to delete a new override. Don’t use a previously retrieved file.

Org default flexipage override assignment metadata can’t be retrieved from a managed package.

## Wildcard Support in the Manifest File

This metadata type doesn’t support the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

