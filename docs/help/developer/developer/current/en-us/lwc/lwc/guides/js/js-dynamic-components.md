---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72a69aa684c2998caba9a2eba6425912611c3283306f482f6328162e39d1d3af
title: Dynamically Instantiate Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/js/js-dynamic-components.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/js-dynamic-components.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28a565aa9359f02dd7eb50b4b2147ff94c4c963faf0d584e2d859c1ba6504f46
products:
  - Salesforce Platform
---
# Dynamically Instantiate Components

Dynamic component instantiation can help you to avoid loading large modules that you don’t always need. Also, you can instantiate a component instance when the underlying component constructor isn’t known until runtime. Dynamic import is a convenient solution to make a component more customizable. However, it isn’t always the best solution because of the runtime performance overhead it introduces, so don’t overuse it.


## Environment Setup and Caching

Before developing with dynamic components, ensure that your org is configured to immediately reflect your code changes.

1. **Enable Lightning Web Security**. To dynamically import and instantiate Lightning web components, you must [enable Lightning Web Security](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-enable.html).
2. **Disable persistent caching**. To avoid issues where dynamic imports fail to update during development, navigate to **Setup > Session Settings** and uncheck **Enable secure and persistent browser caching to improve performance**. You should re-enable this feature in production for optimal performance.

## Configure the Dynamic Component Capability

To instantiate a dynamic component, a component's configuration file must include the `lightning__dynamicComponent` capability. For example:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
  <apiVersion>59.0</apiVersion>
  <capabilities>
    <capability>lightning__dynamicComponent</capability>
  </capabilities>
</LightningComponentBundle>
```

To use this capability, you must set the `apiVersion` property to 55.0 or later.

For more information on a component's configuration file, see [Component Configuration File](https://developer.salesforce.com/docs/platform/lwc/create/create-components-meta-file.md).

## Dynamic Component Syntax

To instantiate a component dynamically, use the `<lwc:component>` managed element with the `lwc:is` directive in a component's HTML file. When building component names dynamically, make sure that you include the namespace. The syntax for the component name is `c/componentName`, where `c` is the default namespace.

Here's an HTML template that uses `<lwc:component>`.


```html
<template>
    <div class="container">
        <lwc:component lwc:is={componentConstructor}></lwc:component>
    </div>
</template>
```

`<lwc:component>` serves as a placeholder in the DOM that renders the specified dynamic component. You must use `<lwc:component>` with the `lwc:is` directive.

The `lwc:is` directive provides an imported constructor at runtime to the `<lwc:component>` managed element. `lwc:is` accepts an expression that resolves to a `LightningElement` constructor at runtime.

If the constructor is [falsy](https://developer.mozilla.org/en-US/docs/Glossary/Falsy), the `<lwc:component>` tag along with all of its children aren't rendered.

If the expression value is defined but not a `LightningElement` constructor, an error is thrown.

In the component's JavaScript file, import the custom element using the [`import()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import) dynamic import syntax.

```javascript
import { LightningElement } from "lwc";
export default class extends LightningElement {
  componentConstructor;
  // Use connectedCallback() on the dynamic component
  // to signal when it's attached to the DOM
  connectedCallback() {
    import("c/concreteComponent")
      .then(({ default: ctor }) => (this.componentConstructor = ctor))
      .catch((err) => console.log("Error importing component"));
  }
}
```

The `import()` call returns a promise that resolves to a `LightningElement` constructor. The element is then rendered instead of the `lwc:component` placeholder. The tag name used for the dynamic component is the value that's returned for the given constructor.

Similar to a regular component, the dynamic component is instantiated and attached to the DOM. If the dynamic component's constructor changes, the existing element is removed from the DOM.

In this example, the following HTML is rendered after the import completes.

```html
<div class="container">
  <c-concrete-component></c-concrete-component>
</div>
```

Instead of using the [`then()` method](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/then), you can use the operators `async/await` with `try/catch` to return the component constructor and handle network failures or invalid metadata. Because `connectedCallback()` is synchronous, call the async helper from `connectedCallback()` instead of marking the callback itself as `async`. For details, see [Don't mark lifecycle hooks as `async`](https://developer.salesforce.com/docs/platform/lwc/create/create-lifecycle-hooks-dom.md).

```javascript
import { LightningElement } from "lwc";
export default class App extends LightningElement {
  componentConstructor;
  connectedCallback() {
    this.loadComponent();
  }
  async loadComponent() {
    try {
      const { default: ctor } = await import("c/myComponent");
      this.componentConstructor = ctor;
    } catch (err) {
      console.error("Error importing component", err);
    }
  }
}
```

## Select a Dynamic Component

A custom element must be attached to the DOM before you can select it. To select a dynamic component, use the `lwc:ref` directive or use an attribute that's assigned to the component, such as a class name.


```html
<template>
    <lwc:component lwc:is={componentConstructor}
                   lwc:ref="myCmp">
    </lwc:component>
</template>
```

To identify if a dynamic component is attached to the DOM:

- Use `connectedCallback` in the dynamic component to signal when it's attached to the DOM.
- Use `renderedCallback` on the parent component to detect when the dynamic component has rendered to the DOM.

```javascript
import { LightningElement } from "lwc";
export default class extends LightningElement {
  componentConstructor;

  connectedCallback() {
    import("lightning/concreteComponent")
      .then(({ default: ctor }) => (this.componentConstructor = ctor))
      .catch((err) => console.log("Error importing component"));
  }

  renderedCallback() {
    // this.refs.myCmp will be available on the next rendering cycle after the constructor is set
    if (this.refs.myCmp) {
      // this.refs.myCmp will contain a reference to the DOM node
      console.log(this.refs.myCmp);
    }
  }
}
```

In Jest tests, the component's tag name for a dynamic component is an internal default value. To select the dynamic component in a Jest test, we recommend that you use a different selector by appending a [custom data attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/data-*).


```html
<lwc:component
    lwc:is={componentConstructor}
    contact={contact}
    data-id-dynamic-cmp="c-dynamic-component"
></lwc:component>
```

In the Jest test, select the component using this syntax.

```javascript
const dynamicCmpEl = element.shadowRoot.querySelector(
  '[data-id-dynamic-cmp="c-dynamic-component"]',
);
```

For more information, see [Write Jest Tests for Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/testing/unit-testing-using-jest-create-tests.md).

## Assign Attributes and Template Directives

All supported HTML attributes that can be applied to an `HTMLElement` can also be applied to `lwc:component`.

Some examples include:

- Standard [global HTML attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes)
- Custom HTML attributes, such as `data-*`
- Event listeners

Dynamic components behave like standard Lightning web components. `lwc:component` supports [the directives for HTML elements](https://developer.salesforce.com/docs/platform/lwc/reference/reference-directives.md), except for `lwc:external`.

## Dynamic Component's Children Elements

You can include child elements on the dynamic component. `<lwc:component>` first renders the dynamic component and then its children. Each time the dynamic component changes, the existing element is removed from the DOM along with all of its children. The new dynamic component is then rendered along with its children.


```html
<template>
    <lwc:component lwc:is={ctor}>
        <span>child</span>
    </lwc:component>
</template>
```

## Pass Properties in Markup

Passing a property to a dynamic component is similar to [passing a property to a child component](https://developer.salesforce.com/docs/platform/lwc/reactivity/reactivity-public.md). In the dynamic component, annotate the property with `@api` and use it in the template.

```javascript
// dynamicCmp.js
import { LightningElement, api } from "lwc";

export default class extends LightningElement {
  @api text;
}
```

In the placeholder component, import your custom element.

```javascript
// myApp.js
import { LightningElement } from "lwc";
import DynamicCmp from "c/dynamicCmp";

export default class extends LightningElement {
  componentConstructor = DynamicCmp;
}
```

Pass in the value for the `text` property.


```html
<!-- myApp.html -->
<template>
  <lwc:component lwc:is={componentConstructor} text="I love dynamic components!"></lwc:component>
</template>
```

In certain cases, it might not be possible to set all the potential properties a dynamic component can accept via the standard markup syntax. For example, when the component to be instantiated isn't known in advance, or the components to be instantiated accept a different set of public properties.

In those specific cases, the [`lwc:spread` directive](https://developer.salesforce.com/docs/platform/lwc/create/create-components-spread-properties.md) can be used to dynamically set to dynamic component properties at runtime. `lwc:spread` also enables elements to accept an object that's bound as properties at runtime.

Make the properties public by annotating them with `@api`.

```javascript
// dynamicCmp.js
import { LightningElement, api } from "lwc";

export default class extends LightningElement {
  @api city;
  @api state;
}
```

Use the properties in your template.

```html
<!-- dynamicCmp.html -->
<template>
  <p>{city}, {state}</p>
</template>
```

Import your custom element as usual, and create a `childProps` object with the property name and values.

```javascript
// myApp.js
import { LightningElement } from "lwc";

export default class extends LightningElement {
  componentConstructor;
  childProps = { city: "San Francisco", state: "CA" };

  connectedCallback() {
    // import your custom element
  }
}
```

Use `lwc:spread` to pass in your properties, which then renders "San Francisco, CA" on the dynamic component.


```html
<!-- myApp.html-->
<template>
  <lwc:component lwc:is={componentConstructor} lwc:spread={childProps}></lwc:component>
</template>
```

## Attach Event Listeners and Pass Properties to Dynamic Components

In most cases, you want to set the properties and attach the event listeners based on which component is dynamically loaded. By using `lwc:component` with `lwc:is`, you can load components dynamically. Additionally, use the `lwc:spread` directive to set which properties to pass. Use `lwc:on` to dynamically set which event listeners to attach to the components.

The example shows how you can use all four directives to load components dynamically while passing properties to them and attaching event handlers for them.

The example includes 3 components

- `dynamic`: Loads either `childA` or `childB` dynamically
- `childA` : Dispatches the `customEventA` event with data
- `childB` : Dispatches the `customEventB` event with data

The `dynamic` component defines the properties and an event handler, passing it to the `childA` and `childB` components.


```html
<!-- dynamic -->
<template>
  <lightning-button onclick={switchComponent} label="Switch Component"> </lightning-button>

  <!-- Dynamically loads childA or childB -->
  <lwc:component lwc:is={dynamicCtor} lwc:spread={childProps} lwc:on={eventHandlers}>
  </lwc:component>

  <!-- Displays the event detail from childA or childB -->
  <p>Custom event received: {customEvent}</p>
</template>
```

When the button on `dynamic` is clicked, it creates either the `childA` or `childB` component dynamically with the passed in properties and event handler.

```javascript
// dynamic.js
import { LightningElement } from "lwc";
import ChildA from "c/childA";
import ChildB from "c/childB";

export default class DynamicComponent extends LightningElement {
  customEvent = "";
  dynamicCtor = ChildA; // Start with ChildA

  get childProps() {
    return this.dynamicCtor === ChildA
      ? { name: "Child A Name", age: 30 }
      : { name: "Child B Name", age: 5 };
  }

  get eventHandlers() {
    return this.dynamicCtor === ChildA
      ? { customEventA: this.handleCustomEventA }
      : { customEventB: this.handleCustomEventB };
  }

  handleCustomEventA(event) {
    this.customEvent = `Hello from ${event.detail}`;
  }

  handleCustomEventB(event) {
    this.customEvent = `Hello from ${event.detail}`;
  }

  switchComponent() {
    this.dynamicCtor = this.dynamicCtor === ChildA ? ChildB : ChildA;
  }
}
```

`childA` and `childB` are similar components that differ only for the custom events they dispatch.

```html
<!-- childA -->
<template>
  <div>Child A Component</div>
  <p>Name: {name}</p>
  <p>Age: {age}</p>
</template>
```

When you click the **Switch Component** button, the custom event on `childA` or `childB` is dispatched, depending on which child component is loaded.

```javascript
import { LightningElement, api } from "lwc";

export default class ChildA extends LightningElement {
  @api name;
  @api age;

  connectedCallback() {
    this.dispatchEvent(new CustomEvent("customEventA", { detail: "Child A" }));
  }
}
```

## Pass Record ID to a Dynamic Component

A dynamic component can load data based on [record context](https://developer.salesforce.com/docs/platform/lwc/use/use-record-context.md). To retrieve the record ID on a page, pass the record ID value to the dynamic component. Passing the record ID to a dynamic component is similar to [passing a property to a child component](https://developer.salesforce.com/docs/platform/lwc/reactivity/reactivity-public.md).


```html
<!-- myApp.html -->
<template>
    <lwc:component record-id={recordId} lwc:is={componentConstructor} > </lwc:component>
</template>
```

Retrieve the component module at runtime.

```javascript
// myApp.js
import { LightningElement, api } from "lwc";

export default class extends LightningElement {
  componentConstructor;
  @api recordId;

  connectedCallback() {
    this.loadComponent();
  }

  async loadComponent() {
    const { default: ctor } = await import("c/myComponent");
    this.componentConstructor = ctor;
  }
}
```

The record ID is passed to the dynamic component and you can use it to retrieve record data based on the ID.

## Attach Event Listeners with Dynamic Component Loading

To dynamically load components and attach event listeners to them, use [`lwc:on`](https://developer.salesforce.com/docs/platform/lwc/events/events-handling.md) with `lwc:component`. The `lwc:component` element works together with the `lwc:is` directive to load a child component dynamically.


```html
<template>
  <lwc:component lwc:is={childComponent} lwc:on={eventHandlers}></lwc:component>
</template>
```

Define your event handlers for the child component.

```javascript
import { LightningElement } from "lwc";
import ChildComponent from "c/childComponent";

export default class ParentComponent extends LightningElement {
  childComponent = ChildComponent;

  eventHandlers = {
    customEvent: this.handleCustomEvent,
  };

  handleCustomEvent(event) {
    console.log("Custom event received:", event.detail);
  }
}
```

The child component contains a button that dispatches the custom event when clicked.


```html
<template>
  <lightning-button onclick={dispatchCustomEvent} label="Click Me"> </lightning-button>
</template>
```

Dispatch the custom event in the child component, which is then handled by the parent component.

```javascript
import { LightningElement } from "lwc";

export default class ChildComponent extends LightningElement {
  dispatchCustomEvent() {
    const event = new CustomEvent("customEvent", {
      detail: { message: "Hello from Child Component!" },
    });
    this.dispatchEvent(event);
  }
}
```

## Dynamic Components in Packages

You can use dynamic components in managed packages only. Dynamic components in unlocked packages aren't supported.

## Performance Considerations

Since dynamic imports are “dynamic” by nature, the framework doesn’t prefetch those modules in advance, which can sometimes be detrimental to user experience.

When you use a static import statement, the framework delivers the component and all its dependencies in a single JavaScript file at runtime. To fetch a component that is dynamically imported, the framework has to do a network roundtrip if the content isn’t already stored in the browser HTTP cache.

In this example, the `BundleExample` component class is served with the `StaticImport` component class to the browser as a single JavaScript module. The `DynamicImport` component class is retrieved at runtime when the `loadModule` function is invoked.

```javascript
import { LightningElement } from "lwc";
import StaticImport from "c/static-import";

export default class BundleExample extends LightningElement {
  async loadModule() {
    const { default: DynamicImport } = await import("c/dynamic-import");
    return DynamicImport;
  }
}
```

Consider these recommendations when working with dynamic components.

### Make the dynamic imports statically analyzable

While not currently implemented, future framework optimizations can optimize code where dynamic imports are statically analyzable. Pass a JavaScript string literal to the `import()` function:

```javascript
import("c/analyzable"); // 👍: Statically analyzable
import("c/" + "analyzable"); // 👎: Not statically analyzable
import("c/" + componentName); // 👎: Not statically analyzable
```

There are always cases where dynamic imports can’t be statically analyzed. This scenario is especially true when the component name is defined via metadata. For all other cases, we strongly recommend making all your dynamic imports statically analyzable to avail of future framework optimizations.

### Don’t overuse dynamic imports

Dynamic import is a convenient solution to make a component more customizable. However, it isn’t always the best solution because of the runtime performance overhead it introduces. Let's illustrate the potential pitfalls with some examples.

In this first example, we create a chart component, `c/chart`. It accepts chart type as a public property that can be set to either be bar, pie, or line. Internally, the component uses one of the c/barChart, c/pieChart, or c/lineChart components to render the chart based on the type.

```javascript
// 👎 DON'T USE THIS
// Example with non statically analyzable dynamic import:
import { LightningElement, api } from "lwc";

const KNOWN_TYPE = new Set(["bar", "pie", "line"]);

export default class App extends LightningElement {
  chartCtor;

  _type = "line";

  @api
  get type() {
    return this._type;
  }
  set type(val) {
    if (!KNOWN_TYPE.has(val)) {
      console.warn(`Unknown chart type: ${val}`);
    }

    this._type = val;

    const chartComponentName = `c/${val}Chart`;
    import(chartComponentName).then(({ default: ChartCtor }) => {
      this.chartCtor = ChartCtor;
    });
  }
}
```

If the total bundle size of `c/barChart`, `c/pieChart`, and `c/lineChart` is small, it's preferable to update the `c/chart` component to use static imports to avoid the network roundtrip at runtime. Generally, we recommend that you start with static import and use dynamic import if performance becomes an issue due to import of components that aren't strictly needed.

```javascript
// 👍 USE THIS
// Example with static imports:
import { LightningElement, api } from "lwc";

import BarChart from "c/barChart";
import PieChart from "c/pieChart";
import LineChart from "c/lineChart";

const KNOWN_TYPE = new Set(["bar", "pie", "line"]);
const CHART_MAPPING = {
  bar: BarChart,
  pie: PieChart,
  line: LineChart,
};

export default class App extends LightningElement {
  chartCtor;

  _type = "line";

  @api
  get type() {
    return this._type;
  }
  set type(val) {
    if (!KNOWN_TYPE.has(val)) {
      console.warn(`Unknown chart type: ${val}`);
    }

    this._type = val;
    this.chartCtor = CHART_MAPPING[val];
  }
}
```

If statically importing all three modules negatively impacts runtime performance due to the bundle size increase, it’s still possible to update the example to turn the non-statically analyzable dynamic import into a statically analyzable one.

```javascript
// 👍 USE THIS
// Example with statically analyzable dynamic import:
import { LightningElement, api } from "lwc";

const KNOWN_TYPE = new Set(["bar", "pie", "line"]);
const CHART_MAPPING = {
  bar: () => import("c/barChart"),
  pie: () => import("c/pieChart"),
  line: () => import("c/lineChart"),
};

export default class App extends LightningElement {
  chartCtor;

  _type = "line";

  @api
  get type() {
    return this._type;
  }
  set type(val) {
    if (!KNOWN_TYPE.has(val)) {
      console.warn(`Unknown chart type: ${val}`);
    }

    this._type = val;
    CHART_MAPPING[val]().then(({ default: ChartCtor }) => {
      this.chartCtor = ChartCtor;
    });
  }
}
```

Here's another example illustrating this principle. In the example, we create a `c/field` component that is in charge of rendering an entity field value. Since it's a generic component, it accepts a renderer public property that is the name of the component to use to render this field. Unlike in the previous example, the list of known renderers isn’t known in advance because the `c/field` component potentially accepts any component name.

```javascript
// 👎 DON'T USE THIS
// Example with component name as prop:
import { LightningElement, api } from "lwc";

export default class Field extends LightningElement {
  rendererCtor;

  _renderer;

  @api
  get renderer() {
    return this._renderer;
  }
  set renderer(val) {
    this._renderer = val;

    import(val).then(({ default: rendererCtor }) => {
      this.rendererCtor = rendererCtor;
    });
  }
}
```

A more performant approach would be for the `c/field` component to accept the renderer constructor as a public property instead of the renderer component name. This only works if the component isn’t exposed to a builder, such as the Lightning App Builder.

```javascript
// 👍 USE THIS
// Example with component constructor as prop:
import { LightningElement, api } from "lwc";

export default class Field extends LightningElement {
  @api rendererCtor;
}
```

In this alternative design, the field component delegates to its parent the loading of the renderer component class. The parent component can now use either a static or a dynamic import depending on its requirements.

### Use String Interpolation

If you must drive the UI from Custom Metadata or Apex where the component name is only known at runtime, use string interpolation with backticks. Note that you must explicitly include the namespace (for example, `c/`) within the import string.

```
import(`c/${this.metaDataValue}`)
```

Interpolated strings can’t be evaluated during the build process, which prevents the framework from pre-bundling your dependencies. This adds unnecessary runtime overhead. Stick to static mapping unless you absolutely need dynamic values.

## Tooling and Debugging

To confirm that a dynamic component has been swapped (and not just hidden), use your browser developer tools to inspect the DOM. The custom element tag should be removed and replaced when the `componentConstructor` changes.

**See Also**

- [_Security for Lightning Components_: Lightning Web Security](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-intro.html)
- [_Salesforce Developers' Blog_: Dynamic Components for Lightning Web Components Is Now GA](https://developer.salesforce.com/blogs/2023/10/dynamic-components-for-lightning-web-components-is-now-ga)
