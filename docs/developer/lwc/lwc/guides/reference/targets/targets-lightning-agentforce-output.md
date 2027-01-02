---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef72590f75fce071fee34f380d069a2216f245eaaf5f6a909cac98fb33d9bf0b
title: lightning__AgentforceOutput Target
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/targets/targets-lightning-agentforce-output.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/targets-lightning-agentforce-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: adcc7d15f3bb96072f5bac2a1f94449a0c686c5066c5dd4efa3dc2474424a59c
products:
  - Salesforce Platform
---
# `lightning__AgentforceOutput` Target

Enables a component to be used in agent actions. Use this target to configure your component to display output data from an agent action.

## Syntax

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
   <apiVersion>64.0</apiVersion>
   <isExposed>true</isExposed>
   <targets>
       <target>lightning__AgentforceOutput</target>
   </targets>
   <targetConfigs>
       <targetConfig targets="lightning__AgentforceOutput">
           <sourceType name="lightning__customType"></sourceType>
           <property name="myString" type="lightning__textType"></property>
           <property name="myBoolean" type="lightning__booleanType"></property>
       </targetConfig>
   </targetConfigs>
</LightningComponentBundle>
```

## `targetConfigs` (Optional)

Configures the component for different targets and defines component properties. For agent actions, `lightning__AgentforceInput` and `lightning__AgentforceOutput` are supported targets. The `targetConfigs` tag contains at least one `targetConfig` tag.

### `targetConfig`

Configures a component for action output with this attribute.

| Attribute | Description                                                                                                                                                                                                                                              | Required |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `targets` | Specify 1 or more [targets](https://developer.salesforce.com/docs/platform/lwc/reference-configuration-tags.md#targets) in the `targets` attribute, such as `<targetConfig targets="lightning__AgentforceOutput">` or `<targetConfig targets="lightning__AgentforceInput,lightning__AgentforceOutput">`. | Yes      |

### `sourceType` (Optional)

Specifies the data type that the agent action output provides to the component. The `lightning__AgentforceOutput` target can have up to one `sourceType` tag.

| Attribute      | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Required |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `name`         | Name of the Lightning type that the agent action output provides to the component. This can be a [standard Lightning type](https://developer.salesforce.com/docs/einstein/genai/guide/lightning-types-references.html) or a custom Lightning type. <ul><li>When you specify a custom Lightning type, you restrict the component to that type. This restriction means the component can only be used with that specific custom Lightning type and can't be reused with any other.</li><li>To use this component with a different custom Lightning type, create another `<targetConfig>` entry and specify the new type in its `targetType` attribute.</li></ul> | Yes      |
| `itemTypeName` | Name of the Lightning type that the agent action output provides to the component. This can be a [standard Lightning type](https://developer.salesforce.com/docs/einstein/genai/guide/lightning-types-references.html) or a custom Lightning type. **This attribute can only exist when the `name` attribute is a list or a similar type.**                                                                                                                                                                                                                                                                                                                    | No       |

### `property`

Specifies a public property of a component. The component author defines the property in the component’s JavaScript class by using the `@api` decorator. See the [Usage](#usage) section.

Use the `property` tag with these attributes.

| Attribute | Type   | Description                                                                                                                                                                                                                                                                                                                                                                     | Required |
| --------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `name`    | String | The property name. The component's JavaScript class must have an `@api` property with the same name as the property name value.                                                                                                                                                                                                                                                 | Yes      |
| `type`    | String | The property’s data type. Make sure that this value matches the type assigned to the property in the component’s JavaScript module. If the types don’t match, the value in the configuration file takes precedence. Supports [standard Lightning types](https://developer.salesforce.com/docs/einstein/genai/guide/lightning-types-references.html) and custom Lightning types. | Yes      |

## Usage

To expose a component property in an agent action, define the property in the component’s JavaScript class using the `@api` decorator.

```javascript
import { LightningElement, api } from "lwc";
export default class MyComponent extends LightningElement {
  @api myString;
  @api myBoolean;
}
```

**See Also**

- [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/reference-configuration-tags.md)
- [Custom Lightning Types](https://developer.salesforce.com/docs/einstein/genai/guide/lightning-types-references.html)
