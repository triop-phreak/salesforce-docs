---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f929427a9355c186592b7b3ff02df8922fb33c00d1b38289179d0daa6c6bc07
title: Metadata Definition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/metadata-wizard/metadata-definition.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/metadata-definition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a50545c604b246cf39ee777b7108fb24828467428ec903318f954c1651008058
products:
  - Consumer Goods
---

# Metadata Definition

This topic describes the metadata structure and the available wizard components that can be used to build wizards.

## Wizard Configuration

Wizards are generated from a metadata JSON structure defining the list of components that are part of a wizard along with some additional properties to define the available actions and the general layout.

|Property|Type|Required?|Default Value|Description|
|--------|----|---------|-------------|-----------|
|footerLeftButtons|Array\<String \| WizardButtonMetadata>|false|[]|List of button actions that appears on the footer. The actions **cancel** and **submit** have default button styles and can be specified as strings. For custom actions, use the `WizardButtonMetadata` structure to define proper styling for the buttons.|
|footerRightButtons|Array\<String \| WizardButtonMetadata>|false|[]|List of button actions that appears on the footer. The actions **cancel** and **submit** have default button styles and can be specified as strings. For custom actions, use the `WizardButtonMetadata` structure to define proper styling for the buttons.|
|components|Array\<WizardComponentMetadata>|true| |List of metadata definitions for the components in the wizard.|
|columns|Number|false|2|Number of columns the WizardComponent displays.|
|title|String|true| |Title for the wizard that is displayed on the header of the modal.|
|size|String|true| |Wizard modal size.<br/>Possible values:<br/><ul><li>small</li><li>large</li></ul>|

## WizardComponentMetadata

This metadata type describes the components that are inside the wizard. Components render in same order they’re placed in the list.

Each component has its own specific attributes, however, all components share a common set of attributes that must be specified:


```nolang
{
    "id": "mySlogan"
    "type": "Text",
    "outputProperty": "Slogan",
    "required": true,
    "label": "Slogan",
    "maxLength": 80,
    "minLength": 1,
    "defaultValue": ""
}
```

|Property|Type|Required|Description| | |
|--------|----|--------|-----------|--|--|
|id|String|true|Case-sensitive unique identifier of the component instance. This identifier must be unique between all components in the wizard metadata configuration| | |
|type|String|true|Type of the component to render. this attribute indicates the component that is rendered on UI. Also, this attribute defines the additional attributes required for the component.| | |

## WizardButtonMetadata

This metadata structure defines the buttons that appear at the bottom of the wizard.

|Property|Type|Required|Description|
|--------|----|--------|-----------|
|type|String|true|The action that will be performed after clicking the button. Button type is a free text, which is returned along with the output object when the user clicks a button.|
|brand|String|true|UI Type of the button. Possible values are:<ul><li>`base`</li><li>`neutral`</li><li>`brand`</li><li>`brand-outline`</li><li>`destructive`</li><li>`destructive-text`</li><li>`inverse`</li><li>`success`</li></ul>|
|label|String|true|Label for the button.|

