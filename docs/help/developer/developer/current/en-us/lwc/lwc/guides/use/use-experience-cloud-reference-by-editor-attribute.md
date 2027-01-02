---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 361ca81498bcfcf8bfa8aac7fff3e91b3dd278e3029d62f96b5abc4118b71314
title: Reference a Custom Property Editor by Editor Attribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-experience-cloud-reference-by-editor-attribute.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-experience-cloud-reference-by-editor-attribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a74f97d05374296265d32a6a642808f9ff4b3b2c779df58e8209d495060591d
products:
  - Salesforce Platform
---
# Reference a Custom Property Editor by Editor Attribute

A component property can reference a custom property editor directly through the `editor` attribute. The `editor` attribute is a reference to a custom property editor by a `fullyQualifiedName` string. This option is best if you want only to override the default user experience, without needing the additional validations of a custom property type.

In the Custom Article component example in the [sample components](https://github.com/salesforce-experiencecloud/custom-property-editor-code-samples/tree/master/lightningTypeExamples), you specify an `editor` reference to the custom `alignmentCPE` for the `textAlignment` property.

```xml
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

Don't use the `editor` attribute for a property if the property's `type` attribute references a custom `LightningTypeBundle`. Instead, specify the editor component as a component override in the `editor.json` file of the custom `LightningTypeBundle`. See [Lightning Type UI Configuration](https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types-ui-config.html) for details.

**See Also**

- _Code samples_: [custom-property-editor-code-samples](https://github.com/salesforce-experiencecloud/custom-property-editor-code-samples/tree/master/lightningTypeExamples)
- [Lightning Type UI Configuration](https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types-ui-config.html)
