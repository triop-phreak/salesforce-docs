---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff30160cbc0ae6a35a474ba5549227ba64d807f7802d0f06967bf34e48f42bd9
title: Reference a Custom Property Type by Type Attribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-experience-cloud-reference-by-type-attribute.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-experience-cloud-reference-by-type-attribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 922ca1d0beefa4776dcd22f88275eed03dfddf26c8944ec39d64df7476341303
products:
  - Salesforce Platform
---
# Reference a Custom Property Type by Type Attribute

A component property can reference a custom property type via the existing `type` attribute. Previously, the `type` property was limited to a specific set of types, such as String, Integer, Boolean. Now the `type` property can be a `fullyQualifiedName` string that references a standard Lightning type or a custom `LightningTypeBundle`.

In the Custom Article component example, update the `js-meta.xml` file for `CustomArticle` and use the `type` attribute to reference a Lightning property type for the `articleDate` property.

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
     <property  name="articleDate" type="lightning__dateType" label="Date Updated" />
   </targetConfig>
 </targetConfigs>
</LightningComponentBundle>
```

In the same component example, you use the `type` attribute to reference the custom property type `layoutProperty`.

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
       <property name="layoutProperties" type="c__layoutProperty" label="Layout" />
   </targetConfig>
 </targetConfigs>
</LightningComponentBundle>
```

You can override the `label` and `description` attributes in the `<property>` definition of a custom property type. A change to the `label` attribute overrides the property's `title` attribute.

In the preceding example, the `layoutProperty` label "Layout" overrides the title "Layout Properties" specified in the `schema.json` file.

**See Also**

- _Code samples_: [custom-property-editor-code-samples](https://github.com/salesforce-experiencecloud/custom-property-editor-code-samples/tree/master/lightningTypeExamples)
