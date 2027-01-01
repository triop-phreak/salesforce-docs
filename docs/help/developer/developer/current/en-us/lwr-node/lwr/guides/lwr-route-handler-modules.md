---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 242cac76857ce2ab6fca4bfe469ebb1c81eb4bd0e7d26889eb0efe5c487dda0d
title: Route Handler Modules
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/lwr/guides/lwr-route-handler-modules.md
canonical_url: https://developer.salesforce.com/docs/platform/lwr/guide/lwr-route-handler-modules.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 192da2b3904f81334dc2378bf0215dc9d226db4f1577f0336653d66fbc8457df
products:
  - Salesforce Platform
---
# Route Handler Modules

After a router confirms that an incoming location change matches a route definition, what happens next?

The router accesses `RouteDefinition.handler` to determine the associated **view**, or the component that displays when the application navigates to a location. A `RouteHandler` module uses its `update()` function to provide the router with the right view to display.

Let's break down this process in detail.

**note:** Route handler **modules**, which are used in client-side routing, aren’t the same as [route handler **functions**](https://developer.salesforce.com/docs/platform/lwr/guide/lwr-routing-server.md#route-handler-functions), which are used in server-side routing.

## Call RouteDefinition.handler

After a router validates an incoming location change, it accesses the `handler` property of the corresponding route definition to determine the new view.

[`RouteDefinition.handler`](https://developer.salesforce.com/docs/platform/lwr/references/csr-reference/routedefinition.html) contains a [Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise) for the `RouteHandler` module. In LWR, route handler modules are always provided via promises. Promises allow the module code to be lazily loaded, which improves application performance.

## Create RouteHandler module

Then, the router uses the `new()` method to create a RouteHandler module. The route handler is active upon construction, and it can immediately pass results to the callback via the `update()` method.

### new()

[`new()`](https://developer.salesforce.com/docs/platform/lwr/references/csr-reference/new.html) takes a reference to a route handler callback (`RouteHandlerCallback`).

```
public void new(callback: RouteHandlerCallback)
```

### RouteHandlerCallback and RouteDestination

`RouteHandlerCallback` contains a route destination object ([`RouteDestination`](https://developer.salesforce.com/docs/platform/lwr/references/csr-reference/routedestination.html)). `RouteDestination` contains a [`ViewSet`](https://developer.salesforce.com/docs/platform/lwr/references/csr-reference/routedestination.html#viewset) object that specifies the view to display.

```
type RouteHandlerCallback = (routeDestination: RouteDestination) => void;
```

![Diagram showing input and output for `new()`.](https://developer.salesforce.com/docs/media/method-new.png '{"class": "image-lg"}')

It's important to maintain a reference to the callback in the RouteHandler module, like this:

```
export default class RecipeHandler {
    callback: RouteHandlerCallback;   // Callback for the route handler module RecipeHandler

    constructor(callback: RouteHandlerCallback) {
        this.callback = callback;     // Important: maintain a reference to the callback
    }
}
```

## Pass RouteInstance to RouteHandler.update()

Finally, `RouteHandler.update()` takes `RouteInstance` and returns view component information via a callback from the `update` function. This changes what the user sees in the browser.

[`RouteInstance`](https://developer.salesforce.com/docs/platform/lwr/references/csr-reference/routeinstance.html) contains information about a location ([`PageReference`](https://developer.salesforce.com/docs/platform/lwr/references/csr-reference/pagereference.html)). It tells the route handler which view to show the user.

```
interface RouteInstance {
    // location information passed to `RouteHandler.update()`
    id: string; // RouteDefinition.id
    attributes: { [key: string]: string | null };
    state: { [key: string]: string | null };
    pageReference: PageReference;
}
```

### update()

The [`update()`](https://developer.salesforce.com/docs/platform/lwr/references/csr-reference/update.html) method accepts a `RouteInstance` object.

`update()` invokes the `RouteHandlerCallback` from `RouteHandler.new` to return the `ViewSet` that corresponds to the callback's `RouteDestination`.

![Diagram showing input and output for `update()`.](https://developer.salesforce.com/docs/media/method-update.png '{"class": "image-lg"}')

## RouteHandler Example

`recipeHandler` below is an example of a `RouteHandler` module.

```
import type { Module, RouteHandlerCallback } from "lwr/router";

export default class RecipeHandler {
  callback: RouteHandlerCallback;

  // Create new RouteHandler module via callback
  constructor(callback: RouteHandlerCallback) {
    this.callback = callback; // Important: maintain a reference to the callback
  }

  // Implementation of dispose()
  dispose(): void {
    // perform cleanup tasks
  }

  // Implementation of update()
  update(routeInfo: RouteInstance): void {
    // called every time a RouteDefinition with this handler matches a location during processing
    const {
      attributes: { cat }, // location information
    } = routeInfo;
    const category = cat || "entree"; // cat may be null
    const viewSpecifier = `my/${category}Recipe`; // e.g. "my/dessertRecipe"
    this.callback({
      viewset: {
        // return view component info based on the recipe's category
        default: {
          module: (): Promise<Module> => import(viewSpecifier),
          specifier: viewSpecifier,
        },
      },
    });
  }
}
```

[Simple Client-Side Routing](https://developer.salesforce.com/docs/platform/lwr/guide/lwr-routing-example-simple.md) includes examples of additional route definition handlers, including for branching logic.

### dispose()

[`RouteHandler.dispose`](https://developer.salesforce.com/docs/platform/lwr/references/csr-reference/dispose.html) is called when a route handler is no longer needed by the app and no longer emits view changes. A disposed route handler can't be used again.

## Next Steps

To use a router in your app, you have to attach it to the DOM with a router container. To learn how, check out [Router Containers](https://developer.salesforce.com/docs/platform/lwr/guide/lwr-router-containers.md).
