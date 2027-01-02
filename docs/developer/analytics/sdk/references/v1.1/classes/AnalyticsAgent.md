---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b74b25684aef60fbea8d56598507ea9f8a4afbdfc7b52cae60ed5b38c7db42fb
title: "Class: AnalyticsAgent"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1.1/classes/AnalyticsAgent.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/AnalyticsAgent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: abc4879fb6529b2b5d4b542a480df3246757b376b60376309ded69969fe67854
products:
  - Tableau Next
---
# Class: AnalyticsAgent

A web component for embedding an Analytics and Visualization agent.

The `AnalyticsAgent` helps users see and understand data with conversational analytics.
It generates natural language insights, visualizations, and proactive alerts in your flow of work.

The agent supports two operating modes:

- **Single-context mode:** Provide `contextConfig` in `AgentProps` to track a single analytics asset (dashboard, metric, or semantic model).
- **Multi-component mode:** Omit `contextConfig` to automatically track all embedded `AnalyticsDashboard` and `AnalyticsMetric` components on the page.

Use `AgentStyleTokens` to theme the agent UI to match your application's look and feel.

| Methods                                                                                                                         | Accessors                                                                                                                                                                   | Properties                                                  |
| ------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| <ul><li>[`reload()`](#reload)</li><li>[`render()`](#render)</li><li>[`startNewAgentSession()`](#startnewagentsession)</li></ul> | <ul><li>[`componentType`](#componenttype)</li><li>[`height`](#height)</li><li>[`idOrApiName`](#idorapiname)</li><li>[`orgUrl`](#orgurl)</li><li>[`width`](#width)</li></ul> | <ul><li>[`parentIdOrElement`](#parentidorelement)</li></ul> |

## Extends

- `AnalyticsComponent`

## Constructors

### new AnalyticsAgent()

> **new AnalyticsAgent**(`props`): [`AnalyticsAgent`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/AnalyticsAgent.md)

The constructor for AnalyticsAgent.

#### Parameters

• **props**: [`AgentProps`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/AgentProps.md)

The initialization properties for the agent component.

#### Returns

[`AnalyticsAgent`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/AnalyticsAgent.md)

## Usage

```javascript
//JavaScript
//Importing required modules and libraries from the Tableau Next Embedding SDK
import {
  initializeAnalyticsSdk,
  AnalyticsAgent,
  AgentContextType,
  analyticsEventTarget,
  EventName,
} from "@salesforce/analytics-embedding-sdk";

analyticsEventTarget.addEventListener(EventName.ERROR, (errorEvent) => {
  //Listening to global ERROR event, such as SDK or component initialization failures.
  console.log("Received a global error event", errorEvent); //Error details, such as error code and message, are available in the event object
});

await initializeAnalyticsSdk({
  //Configuration object for initializing the Tableau Next Embedding SDK
  authCredential: "<%- authCredential %>", //The frontdoor URL required for authentication
  orgUrl: "<%- org-url %>", //The Salesforce org URL that hosts the Analytics component to embed.
});

// Single-context mode: provide contextConfig to track a specific asset
const analyticsAgent = new AnalyticsAgent({
  parentIdOrElement: "<%- parent-element %>", //The parent ID or element to render the component in
  idOrApiName: "<%- agent-id %>", //The ID of the agent to embed
  contextConfig: {
    //Optional context configuration for single-context mode
    contextType: AgentContextType.DASHBOARD, //The type of the asset to configure the agent for
    contextTypeIdOrApiName: "<%- asset-id-or-api-name %>", //The ID or API name of the asset
  },
});

analyticsAgent.render(); //Renders the agent in the parent HTML element
```

```javascript
// Multi-component mode: omit contextConfig to automatically track all embedded analytics components
const agent = new AnalyticsAgent({
  parentIdOrElement: "<%- parent-element %>",
  idOrApiName: "<%- agent-id %>",
  showHeader: true,
  showHeaderActions: true,
  agentName: "Sales Insights",
  welcomeText: "Ask me anything about your sales data.",
});

agent.render();
```

```typescript
//TypeScript
//Importing required modules and libraries from the Tableau Next Embedding SDK
import {
      AnalyticsAgent,
      AgentContextType,
      initializeAnalyticsSdk,
      analyticsEventTarget,
      EventName,
      type AgentProps,
      type AnalyticsSdkConfig
} from '@salesforce/analytics-embedding-sdk';

analyticsEventTarget.addEventListener(EventName.ERROR, (errorEvent) => {		//Listening to global ERROR event, such as SDK or component initialization failures.
		console.log("Received a global error event", errorEvent)				//Error details, such as error code and message, are available in the event object
});

const config: AnalyticsSdkConfig = {					//Configuration object for initializing the Tableau Next Embedding SDK
 authCredential: "<%- authCredential %>",					//The frontdoor URL required for authentication
 orgUrl: "<%- org-url %>"							//The Salesforce org URL that hosts the Analytics component to be embedded.
};
await initializeAnalyticsSdk(config);				//Initializes the Tableau Next Embedding SDK with the provided configuration and returns a promise that resolves on successful initialization.

const agentProps: AgentProps = {
     parentIdOrElement: '<%- parent-element %>',
     idOrApiName: '<%- agent-id %>',
     contextConfig: {
         contextType: AgentContextType.METRIC,
         contextTypeIdOrApiName: '<%- asset-id-or-api-name %>'
     },
     showHeader: true,
     showHeaderActions: true,
     agentName: 'Revenue Insights',
     welcomeText: 'Ask me about your revenue metrics.'
};

const analyticsAgent: AnalyticsAgent = new AnalyticsAgent(agentProps);

analyticsAgent.addEventListener(EventName.ERROR, (event) => {			//Listening to component specific ERROR event
		console.log("Received error", event);									//Error details (such as error code and message) are available in the event object
	});

analyticsAgent.addEventListener(EventName.COMPONENT_LOADED, () => {			//Listening to COMPONENT_LOADED event triggered when the component gets loaded
		console.log("Component Loaded");
	});

analyticsAgent.render();     					//Renders the agent in the parent HTML element
```

## Multi-org Usage

In multi-org scenarios, always specify the `orgUrl` parameter when creating components:

```javascript
// After initializing SDK with multiple orgs
const agent1 = new AnalyticsAgent({
  parentIdOrElement: "container1",
  idOrApiName: "Agent1",
  contextConfig: {
    contextType: AgentContextType.DASHBOARD,
    contextTypeIdOrApiName: "Dashboard1",
  },
  orgUrl: "https://org1.lightning.force.com", // Required in multi-org
});

const agent2 = new AnalyticsAgent({
  parentIdOrElement: "container2",
  idOrApiName: "Agent2",
  contextConfig: {
    contextType: AgentContextType.METRIC,
    contextTypeIdOrApiName: "Metric1",
  },
  orgUrl: "https://org2.lightning.force.com", // Required in multi-org
});
```

**Note:** The `orgUrl` parameter must be a Lightning URL (e.g., `https://yourorg.lightning.force.com`), not the my.salesforce.com domain URL. All methods of the component operate on the org specified by this `orgUrl`.

#### Overrides

`AnalyticsComponent.constructor`

## Properties

### parentIdOrElement

> **parentIdOrElement**: `string` \| `HTMLElement`

This ID of the container or the container where the analytics component is embedded.

#### Inherited from

`AnalyticsComponent.parentIdOrElement`

## Accessors

### componentType

> `get` **componentType**(): `string`

Returns the component type: `agent`.

#### Returns

`string`

#### Overrides

`AnalyticsComponent.componentType`

---

### height

> `get` **height**(): `string`

The height for the component, in CSS units.
Acceptable string formats include:

- Pixel values (e.g., "800px")
- Percentages (e.g., "100%")
- Relative units (e.g., "2rem", "1.5em")
- Other valid CSS height values.
  If an invalid value is provided, the value defaults to 100%.

> `set` **height**(`val`): `void`

#### Parameters

• **val**: `string`

#### Returns

`string`

- Returns the height of the component.

#### Inherited from

`AnalyticsComponent.height`

---

### idOrApiName

> `get` **idOrApiName**(): `string`

The ID or API name used to identify the Tableau Next component.

> `set` **idOrApiName**(`val`): `void`

#### Parameters

• **val**: `string`

#### Returns

`string`

- Returns the ID or API name of the component to embed.

#### Inherited from

`AnalyticsComponent.idOrApiName`

---

### orgUrl

> `get` **orgUrl**(): `undefined` \| `string`

The org URL for the component.

**Multi-org Note:** In multi-org scenarios, this property identifies which org the component belongs to. Returns a Lightning URL (e.g., `https://yourorg.lightning.force.com`).

> `set` **orgUrl**(`val`): `void`

#### Parameters

• **val**: `string`

#### Returns

`undefined` \| `string`

The org URL, or undefined if not set.

#### Inherited from

`AnalyticsComponent.orgUrl`

---

### width

> `get` **width**(): `string`

The width for the component, in CSS units.
Acceptable string formats include:

- Pixel values (e.g., "800px")
- Percentages (e.g., "100%")
- Relative units (e.g., "2rem", "1.5em")
- Other valid CSS width values.
  If an invalid value is provided, the value defaults to 100%.

> `set` **width**(`val`): `void`

#### Parameters

• **val**: `string`

#### Returns

`string`

- Returns the width of the component.

#### Inherited from

`AnalyticsComponent.width`

## Methods

### reload()

> **reload**(): `Promise`\<`void`\>

Reloads the component to retrieve the latest data from the server.

#### Returns

`Promise`\<`void`\>

- A promise that resolves when reload is complete.

#### Async

#### Inherited from

`AnalyticsComponent.reload`

---

### render()

> **render**(): `Promise`\<`string`\>

Renders the component by appending it to the specified parent element.

#### Returns

`Promise`\<`string`\>

A promise that resolves when the component is loaded successfully, or rejects with an error message if the loading fails.

#### Inherited from

`AnalyticsComponent.render`

---

### startNewAgentSession()

> **startNewAgentSession**(): `Promise`\<`void`\>

Starts a new session for the agent, clearing the current session history.
This is useful for resetting the agent context when the user navigates to a different part of your application.

#### Returns

`Promise`\<`void`\>

A promise that resolves when a new session is created.

#### Example

```typescript
const analyticsAgent = new AnalyticsAgent({
  parentIdOrElement: "<%- parent-element %>",
  idOrApiName: "<%- agent-id %>",
  contextConfig: {
    contextType: AgentContextType.DASHBOARD,
    contextTypeIdOrApiName: "<%- asset-id-or-api-name %>",
  },
});

await analyticsAgent.render();

// Start a fresh agent session, clearing conversation history
await analyticsAgent.startNewAgentSession();
```
