---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30a652a4b70a89e0642f94b56aae9df56cae9bbbe43e6ed4eb3ca7dcccbb9efa
title: lightning__AgentforceInput Target
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/targets/targets-lightning-agentforce-input.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/targets-lightning-agentforce-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ff1f7a02bb407a804b8a5aa22cca71603e5394f03640feff48dca4336447f1e
products:
  - Salesforce Platform
---
# `lightning__AgentforceInput` Target

Enables a component to be used in agent actions. Use this target to configure your component to accept input data from a user in any agent action.

## Syntax

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
   <apiVersion>64.0</apiVersion>
   <isExposed>true</isExposed>
   <targets>
       <target>lightning__AgentforceInput</target>
   </targets>
   <targetConfigs>
       <targetConfig targets="lightning__AgentforceInput">
           <targetType name="lightning__customType"></targetType>
           <property name="myString" type="lightning__textType"></property>
           <property name="myBoolean" type="lightning__booleanType"></property>
       </targetConfig>
   </targetConfigs>
</LightningComponentBundle>
```

## `targetConfigs` (Optional)

Configures the component for different targets and defines component properties. For agent actions, `lightning__AgentforceInput` and `lightning__AgentforceOutput` are supported targets. The `targetConfigs` tag contains at least one `targetConfig` tag.

### `targetConfig`

Configures a component for action input with this attribute.

| Attribute | Description                                                                                                                                                                                                                                               | Required |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `targets` | Specify one or more [targets](https://developer.salesforce.com/docs/platform/lwc/reference-configuration-tags.md#targets) in the `targets` attribute, such as `<targetConfig targets="lightning__AgentforceInput">` or `<targetConfig targets="lightning__AgentforceInput,lightning__AgentforceOutput">`. | Yes      |

### `targetType` (Optional)

Specifies the data type that an agent action input expects from the component. To create a component that takes in one type of data and expects to return a different type of data, include both `sourceType` and `targetType`. For example, a component can let you select a single record from a set of records. The `lightning__AgentforceInput` target can have both `sourceType` and `targetType`, or up to one `targetType` tag.

| Attribute      | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Required |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `name`         | Name of the Lightning type that the agent action input expects from the component. This can be a [standard Lightning type](https://developer.salesforce.com/docs/einstein/genai/guide/lightning-types-references.html) or a custom Lightning type. <ul><li>When you specify a custom Lightning type, you restrict the component to that type. This restriction means the component can only be used with that specific custom Lightning type and can't be reused with any other.</li><li>To use this component with a different custom Lightning type, create another `<targetConfig>` entry and specify the new type in its `targetType` attribute.</li></ul> | Yes      |
| `itemTypeName` | Name of the Lightning type that the agent action input expects from the component. This can be a [standard Lightning type](https://developer.salesforce.com/docs/einstein/genai/guide/lightning-types-references.html) or a custom Lightning type. **This attribute can only exist when the name attribute is a list or a similar type.**                                                                                                                                                                                                                                                                                                                      | No       |

### `sourceType` (Optional)

Specifies the data type that the agent action input provides to the component.

| Attribute      | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Required |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `name`         | Name of the Lightning type that the agent action input provides to the component. This can be a [standard Lightning type](https://developer.salesforce.com/docs/einstein/genai/guide/lightning-types-references.html) or a custom Lightning type. <ul><li>When you specify a custom Lightning type, you restrict the component to that type. This restriction means the component can only be used with that specific custom Lightning type and can't be reused with any other.</li><li>To use this component with a different custom Lightning type, create another `<targetConfig>` entry and specify the new type in its `targetType` attribute.</li></ul> | Yes      |
| `itemTypeName` | Name of the Lightning type that the agent action input provides to the component. This can be a [standard Lightning type](https://developer.salesforce.com/docs/einstein/genai/guide/lightning-types-references.html) or a custom Lightning type. **This attribute can only exist when the `name` attribute is a list or a similar type.**                                                                                                                                                                                                                                                                                                                    | No       |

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
