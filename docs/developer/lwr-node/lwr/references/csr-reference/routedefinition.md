---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23adc0daf779d40680cccdcc832dbc0f29232a8684d3aad085ab6a5491019221
title: RouteDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/lwr/references/csr-reference/routedefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/lwr/references/csr-reference/routedefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11d61c6c3fe3b327be415626b86b56f01be9e5829dfda14b489fa9dccd385679
products:
  - Salesforce Platform
---
# RouteDefinition

[`createRouter()`](https://developer.salesforce.com/docs/platform/lwr/references/csr-reference/createrouter.md) takes a [`RouterConfig`](https://developer.salesforce.com/docs/platform/lwr/references/csr-reference/routerconfig.md) object. `RouterConfig` has to contain an array of `RouteDefinition` objects.

## Syntax

```javascript
interface RouteDefinition<TMetadata = Record<string, any>> {
    id: string;
    uri: string;
    page: Partial<PageReference>
    handler: () => Promise<{ default: RouteHandler }>
    patterns?: { [paramName: string]: string };
    exact?: boolean;
    metadata?: TMetadata;
}
```

## Properties

| Property   | Type    | Required/Optional | Description                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ---------- | ------- | ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`       | String  | Required          | Each `RouteDefinition` has to have a unique identifier.                                                                                                                                                                                                                                                                                                                                                                                         |
| `uri`      | String  |                   | A string pattern for URI locations that match this `RouteDefinition`. You can use the following characters: `/`, `:parameter`, `?`, `&`. You can't use `#` or `*`.                                                                                                                                                                                                                                                                              |
| `page`     |         |                   | The form of page references that match the [`LwrConfigRouteDefinition`](https://developer.salesforce.com/docs/platform/lwr/references/csr-reference/lwrconfigroutedefinition.md). `page` values can be `:parameter` bindings, which map a path or query parameter from the URI to an `attributes` or `state` property, or literal bindings, which hard code a `type`, `attribute`, or `state` property to a literal value. Literal bindings can't contain the following characters: `?`, `*`, `#`, `&`, `+`, `;`, `(`, `)`. |
| `handler`  | String  | Optional          | A promise to a module that's called when a `RouteDefinition` matches a location. For more information, see [Route Handler Modules](https://developer.salesforce.com/docs/platform/lwr/guide/lwr-route-handler-modules.html).                                                                                                                                                                                                                    |
| `patterns` |         | Optional          | A regular expression that a parameter has to match to be valid. To prevent unexpected values in the expression pattern, explicitly wrap the expression in the start-of-line character (`^`) and end-of-line character (`$`). For example: `{"patterns": {"parameter": "^id[0-9a-zA-Z]{5}$"}}`.                                                                                                                                                  |
| `exact`    | Boolean | Optional          | If there's a nested router, this value must be `false`. The default value is `true`.                                                                                                                                                                                                                                                                                                                                                            |
| `metadata` |         | Optional          | Developer-defined metadata in the form of key (string) and value (any type) pairs. You can use the `metadata` property to attach additional information to an [`LwrConfigRouteDefinition`](https://developer.salesforce.com/docs/platform/lwr/references/csr-reference/lwrconfigroutedefinition.md). Extend `LwrConfigRouteDefinition` for required or more strongly typed metadata.                                                                                                                                        |

## Example

```
{
    id: 'namedPage',
    uri: '/:pageName',
    handler: () => import('example/namedPageHandler'),
    page: {
        type: 'namedPage',
        attributes: {
            pageName: ':pageName',
        },
    },
}
```

**See Also**

- [Routers and Route Matching: Route Definitions](https://developer.salesforce.com/docs/platform/lwr/guides/lwr-routers-route-matching.md#route-definitions)
- [Create a Router: Configure createRouter()](https://developer.salesforce.com/docs/platform/lwr/guides/lwr-create-router.md#2-configure-createrouter)
- [Route Handler Modules](https://developer.salesforce.com/docs/platform/lwr/guides/lwr-route-handler-modules.md#1-the-router-calls-routedefinitionhandler)
