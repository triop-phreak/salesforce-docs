---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 176a0c173d095a9bb9e5d3c5402a6e23cf912102e312e04dfeefaa839fb72d8a
title: Which Custom Lightning Component Attribute Types Are Supported in Flows?
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/components/components-config-for-flow-tips-map.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/components-config-for-flow-tips-map.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0250ba6596b1982bcf80bd6bdb6026dbecb6789dd77703908f64196c1ac6aa2
products:
  - Salesforce Platform
---

# Which Custom Lightning Component Attribute Types Are Supported in Flows?

Not all custom Lightning component data types are supported in flows. You can map only these types and their associated collection types between flows and custom Lightning components.

|Flow Data Type|Lightning Component Attribute Type|Valid Values|
|--------------|----------------------------------|------------|
|Apex|Custom Apex Class|Apex classes that define `@AuraEnabled` fields. Supported data types in an Apex class are Boolean, Integer, Long, Decimal, Double, Date, DateTime, and String. Single values as well as Lists are supported for each data type.|
|Boolean|Boolean|True values: `true`, `1`, or equivalent expression. False values: `false`, `0`, or equivalent expression.|
|Currency|Number|Numeric value or equivalent expression|
|Date|Date|`"YYYY-MM-DD"` or equivalent expression|
|Date/Time (API name is DateTime)|DateTime|`"YYYY-MM-DDThh:mm:ssZ"` or equivalent expression|
|Number|Number|Numeric value or equivalent expression|
|Multi-Select Picklist (API name is Multi-Select Picklist.)|String|String value or equivalent expression using this format: `"Blue; Green; Yellow"`|
|Picklist|String|String value or equivalent expression|
|Record, with a specified object (API name is SObject.)|The API name of the specified object, such as Account or Case|Map of key-value pairs or equivalent expression. Flow record values map only to attributes whose type is the specific object. For example, an account record variable can be mapped only to an attribute whose type is Account. Flow data types aren’t compatible with attributes whose type is Object.|
|Text (API name is Text.)|String|String value or equivalent expression|
|Time|Time|"hh:mm:ss.SSSZ" or equivalent expression|

**See Also**  


-   [*Component Library*: lightning:flow Component](https://developer.salesforce.com/docs/component-library/bundle/lightning:flow/documentation)

-   [*Component Library*: lightning:availableForFlowScreens Interface](https://developer.salesforce.com/docs/component-library/bundle/lightning:availableForFlowScreens/documentation)

-   [*Component Library*: lightning:availableForFlowActions Interface](https://developer.salesforce.com/docs/component-library/bundle/lightning:availableForFlowActions/documentation)

