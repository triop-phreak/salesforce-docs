---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bfc474aca1a4557dfea683bbba3166790e097f7a1fb1b6d92d2dc193bbb2da7
title: Debug Wire Adapters
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/debug/debug-wire.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/debug-wire.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff24ff3657b42247a3d7eedba110e773a65dbfbe544cd3da9575f83fd5d112e1
products:
  - Salesforce Platform
---
# Debug Wire Adapters

Use debug mode to troubleshoot your wire adapters with unminified JavaScript and custom formatting.

The easiest way to debug your wire adapters is via Chrome DevTools.

To debug a wire adapter:

1.  [Enable debug mode.](https://developer.salesforce.com/docs/platform/lwc/debug/debug-mode-enable.md)
2.  [In Chrome DevTools, enable custom formatters.](https://developer.salesforce.com/docs/platform/lwc/debug/debug-dev-tools.md)

When you receive data via an `@wire`, your data is bound to a function or a property.

## Inspect a Wired Function

If you use a wired function, you can debug based on the deconstructed `data` and `error` properties in the Sources panel of Chrome DevTools.

![View the Sources panel to inspect your wired function.](https://developer.salesforce.com/media/debug_wire_function.png)

Alternatively, you can debug a wired function using the method described in the next section.

## Inspect a Wired Property or Method

If you use a wired property or method on a component, debug information is available via the custom object formatter.

Each wired property or method returns information with the following shape:

- `data`—The last value returned by the wire adapter
- `config`—The last config reported to the wire adapter
- `context`—Only for context wire adapters
- `isDataProvisionedForConfig`—A boolean that returns whether or not the data provisioned by the wire adapter corresponds to the config. If a config was reported, it returns `true`.

**tip:** The [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo has an [`apexWireMethodToProperty`](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/apexWireMethodToProperty) component that uses a wired property.

Inspect a component instance using `this` or inspect a rendered LWC custom element. For example, click the `<c-apex-wire-method-to-property>` element in the Elements panel of Chrome DevTools.

![Inspect your element in the Elements panel.](https://developer.salesforce.com/media/debug_wire_elements.png)

After you click on the element, open the Console panel and [enter `$0`](https://developer.chrome.com/docs/devtools/console/utilities/) to return the debug information.

![Review the debug information on your element.](https://developer.salesforce.com/media/debug_wire_property.png)

**tip:** An undefined reactive parameter prevents the wire from firing, so both `data` and `error` stay undefined. Confirm that every `$`-prefixed config value has an initial value on the class. See [Wire Service Syntax](https://developer.salesforce.com/docs/platform/lwc/data/data-wire-service-about.md#wire-service-syntax).

**See Also**

- [Understand the Wire Service](https://developer.salesforce.com/docs/platform/lwc/data/data-wire-service-about.md)
- [Handle Errors in Lightning Data Service](https://developer.salesforce.com/docs/platform/lwc/data/data-error.md)
