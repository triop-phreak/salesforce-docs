---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a44bd85f666b92248200fcd20c36c3fb6fee679c08701938854b2eb5766c0465
title: Migrate Interfaces
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/migrate/migrate-interfaces.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/migrate-interfaces.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15097494faaaa6bdd4d91429a85a9cc623b0fa3b703547f25681f04cae359f0e
products:
  - Salesforce Platform
---
# Migrate Interfaces

Implementing an Aura interface enables you to receive context data or to surface your custom component in different contexts, such as in the Lightning App Builder or Experience Builder.

To receive context data in a Lightning web component, import the corresponding module. To surface a component in different contexts, use the `targets` metadata in your `*.js-meta.xml` configuration file. For supported tags, see [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md).

Many Aura interfaces require both JavaScript changes and configuration file changes to achieve LWC functionality. Aura interfaces that aren’t listed don’t currently have an LWC equivalent.

## `clients:availableForMailAppPage`

In `*.js-meta.xml`:

```xml
<targets>
  <target>lightning__Inbox</target>
</targets>
```

Indicates that the component can be used in Lightning App Builder to add to email application panes for the Outlook and Gmail integrations.
See [Create Components for the Outlook and Gmail Integrations](https://developer.salesforce.com/docs/platform/lwc/use/use-config-for-app-builder-email-app-pane.md).

## `clients:hasEventContext`

```javascript
import { LightningElement, api } from 'lwc';
  @api dates;
  @api location;
```

In `*.js-meta.xml`:

```xml
<targets>
  <target>lightning__Inbox</target>
</targets>
```

Indicates that the component takes context information about an event when used with the Outlook and Gmail integrations. See [Create Components for the Outlook and Gmail Integrations](https://developer.salesforce.com/docs/platform/lwc/use/use-config-for-app-builder-email-app-pane.md).

## `clients:hasItemContext`

```javascript
import { LightningElement, api } from 'lwc';
  @api mode;
  @api people;
  @api source;
  @api subject;
  @api messageBody;
```

In `*.js-meta.xml`:

```xml
<targets>
  <target>lightning__Inbox</target>
</targets>
```

Indicates that the component takes context information about an email or calendar event when used with the Outlook and Gmail integrations. See [Create Components for the Outlook and Gmail Integrations](https://developer.salesforce.com/docs/platform/lwc/use/use-config-for-app-builder-email-app-pane.md).

## `flexipage:availableForAllPageTypes`

In `*.js-meta.xml`:

```xml
<targets>
  <target>lightning__AppPage</target>
  <target>lightning__RecordPage</target>
  <target>lightning__HomePage</target>
  <target>lightning__UtilityBar</target>
</targets>
```

Indicates that the component is available for record pages, the utility bar, and any other type of pages. Specify each page type explicitly as a target. See [Configure a Component for Lightning App Builder](https://developer.salesforce.com/docs/platform/lwc/use/use-config-for-app-builder.md) and [Configure a Component for the Utility Bar](https://developer.salesforce.com/docs/platform/lwc/use/use-config-for-utility-bar.md).

## `flexipage:availableForRecordHome`

```xml
<targets>
  <target>lightning__RecordPage</target>
</targets>
```

Indicates that the component is available for record pages only. See [Configure a Component for Lightning App Builder](https://developer.salesforce.com/docs/platform/lwc/use/use-config-for-app-builder.md).

## `force:appHostable`

```xml
 <targets>
     <target>lightning__Tab</target>
  </targets>
```

Indicates that the component can be used as a custom tab in Lightning Experience or the Salesforce mobile app. See [Configure Components for Custom Tabs](https://developer.salesforce.com/docs/platform/lwc/use/use-config-custom-tab.md).

## `force:hasRecordId`

```javascript
import { LightningElement, api } from 'lwc';
  @api recordId;
```

In `*.js-meta.xml`:

```xml
<targets>
  <target>lightning__RecordPage</target>
</targets>
```

Indicates that the component takes a record Id as an attribute. See [Make a Component Aware of Its Record Context](https://developer.salesforce.com/docs/platform/lwc/use/use-record-context.md).

## `force:hasSObjectName`

```javascript
import { LightningElement, api } from 'lwc';
  @api objectApiName;
```

In `*.js-meta.xml`:

```xml
<targets>
  <target>lightning__RecordPage</target>
</targets>
```

Indicates that the component takes the API name of the current record’s object type. See [Make a Component Aware of Its Object Context](https://developer.salesforce.com/docs/platform/lwc/use/use-record-context.md).

## `force:lightningQuickAction`

In `*.js-meta.xml`:

```xml
<targets>
  <target>lightning__RecordAction</target>
</targets>
<targetConfigs>
  <targetConfig targets="lightning__RecordAction">
    <actionType>ScreenAction</actionType>
  </targetConfig>
</targetConfigs>
```

Indicates that the component is a quick action. See [Configure a Component for Quick Actions](https://developer.salesforce.com/docs/platform/lwc/use/use-config-for-quick-actions.md).

**note:** LWC quick actions are currently supported only on the record page.

## `force:lightningQuickActionWithoutHeader`

In `*.js-meta.xml`:

```xml
<targets>
  <target>lightning__RecordAction</target>
</targets>
<targetConfigs>
  <targetConfig targets="lightning__RecordAction">
    <actionType>ScreenAction</actionType>
  </targetConfig>
</targetConfigs>
```

Indicates that the component is a quick action with no header. See [Configure a Component for Quick Actions](https://developer.salesforce.com/docs/platform/lwc/use/use-config-for-quick-actions.md).

**note:** LWC quick actions are currently supported only on the record page.

## `forceCommunity:availableForAllPageTypes`

In `*.js-meta.xml`:

```xml
<targets>
  <target>lightningCommunity__Page</target>
</targets>
```

Indicates that the component can be used in Experience Builder. See [Configure a Component for Experience Builder](https://developer.salesforce.com/docs/platform/lwc/use/use-config-for-community-builder.md).

## `lightning:availableForFlowScreens`

```javascript
import { LightningElement, api } from 'lwc';
import { FlowAttributeChangeEvent, FlowNavigationNextEvent } from 'lightning/flowSupport';
  @api name;
  @api quantity;

  handleChange(event) {
    this.name = event.target.name;
    this.quantity = event.target.quantity;
  }
```

In `*.js-meta.xml`:

```xml
<targets>
  <target>lightning__FlowScreen</target>
</targets>
<targetConfigs>
  <targetConfig targets="lightning__FlowScreen">
      <property name="name" type="String" label="Name" />
      <property name="quantity" type="Integer" />
  </targetConfig>
</targetConfigs>
```

Indicates that the component can be used in a flow screen. See [Configure a Component for Flow Screens](https://developer.salesforce.com/docs/platform/lwc/use/use-config-for-flow-screens.md).

## `lightning:hasPageReference`

```javascript
import { CurrentPageReference } from 'lightning/navigation';
  @wire(CurrentPageReference) pageRef;
```

Indicates that the component accepts a PageReference. See [Navigate to Pages, Records, and Lists](https://developer.salesforce.com/docs/platform/lwc/use/use-navigate.md).

## `lightning:isUrlAddressable`

In `*.js-meta.xml`:

```xml
<isExposed>true</isExposed>
<targets>
  <target>lightning__UrlAddressable</target>
</targets>
```

Indicates that the component is directly addressable via URL with the pattern `/lightning/cmp/componentName`. You can also navigate to the component using the `standard__component` page reference type. See [Navigate to Pages, Records, and Lists](https://developer.salesforce.com/docs/platform/lwc/use/use-navigate.md).

## `lightning:utilityItem`

In `*.js-meta.xml`:

```xml
<targets>
    <target>lightning__UtilityBar</target>
  </targets>
  <targetConfigs>
    <targetConfig targets="lightning__UtilityBar">
      <property name="greeting" type="String" description="Enter a greeting"/>
    </targetConfig>
  </targetConfigs>
```

Indicates that the component can be used as a utility item in an app's utility bar. See [Configure a Component for the Utility Bar](https://developer.salesforce.com/docs/platform/lwc/use/use-config-for-utility-bar.md).
