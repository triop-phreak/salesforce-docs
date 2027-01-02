---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3bd53ea5f16c81f57f14bb1906560eb80945c51e78d062c4159af250f81a45bf
title: XML Configuration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-experience-cloud-xml-configuration.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-experience-cloud-xml-configuration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c818d5f34243e720bbc0970bc70e27ffbc5a46c6834e60bfaa4347bab99e8a4c
products:
  - Salesforce Platform
---
# XML Configuration

The `js-meta.xml` file of a custom property editor component must include the `lightning__PropertyEditor` target to indicate that this component is a property editor.

Here's how the `js-meta.xml` file for `alignmentCPE` looks when the `lightning__propertyEditor` target is set.

```xml
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata" fqn="alignmentCPE">
   <apiVersion>66.0</apiVersion>
   <isExposed>true</isExposed>
   <masterLabel>Alignment Editor Component</masterLabel>
   <targets>
     <target>lightning__PropertyEditor</target>
   </targets>
</LightningComponentBundle>
```

**See Also**

- [`lightning__PropertyEditor` Target](https://developer.salesforce.com/docs/platform/lwc/reference/targets/targets-lightning-property-editor.md)
