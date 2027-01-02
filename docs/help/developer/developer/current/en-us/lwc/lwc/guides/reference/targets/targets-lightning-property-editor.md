---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ebcecef8f8b0a052a846fe01a52dd92e1bafc3505eac8421d0de621049b01f4
title: lightning__PropertyEditor Target
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/targets/targets-lightning-property-editor.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/targets-lightning-property-editor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2508e5bce89a5c1d88ddf2491d09f10118b9b034e8cc3d8ba18acbdbce7cc4b
products:
  - Salesforce Platform
---
# `lightning__PropertyEditor` Target

Enables a component to be used as a custom property editor in an Experience Builder component. Reference it in a `LightningTypeBundle` or in an Experience Builder component's `js-meta.xml` file.

## Syntax

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata" fqn="alignmentCPE">
   <apiVersion>58.0</apiVersion>
   <isExposed>true</isExposed>
   <masterLabel>Alignment Editor Component</masterLabel>
   <targets>
     <target>lightning__PropertyEditor</target>
   </targets>
</LightningComponentBundle>
```

## Usage

To use this component as a custom property editor in a `LightningTypeBundle`, specify the component’s fully qualified name as a component override in the `editor.json` file.

```json
{
  "editor": {
    "componentOverrides": {
      "alignment": {
        "definition": "c/alignmentCPE"
      }
    }
  }
}
```

Alternatively, to use this component as a custom property editor for a component property, reference this component in the editor attribute of the property tag.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata" fqn="customArticle">
 <masterLabel>Custom Article</masterLabel>
 <apiVersion>66.0</apiVersion>
 <targets>
   <target>lightningCommunity__Page</target>
   <target>lightningCommunity__Default</target>
 </targets>
 <targetConfigs>
  <targetConfig targets="lightningCommunity__Default">
    <property  name="textAlignment" type="String" editor="c/alignmentCPE" label="Text Alignment"/>
  </targetConfig>
 </targetConfigs>
</LightningComponentBundle>
```

**See Also**

- [Create a LightningTypeBundle](https://developer.salesforce.com/docs/platform/use/use-experience-cloud-create-lightningtypebundle.md)
- [Create a Custom Property Editor](https://developer.salesforce.com/docs/platform/use/use-experience-cloud-create-custom-editor.md)
