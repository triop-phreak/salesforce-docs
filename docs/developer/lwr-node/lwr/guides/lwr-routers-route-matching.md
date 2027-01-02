---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b8769eecd7c54642f21b0a61d62aae7554e8fff802daa63ec6c47196aad3ee6
title: Routers and Route Matching
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/lwr/guides/lwr-routers-route-matching.md
canonical_url: https://developer.salesforce.com/docs/platform/lwr/guide/lwr-routers-route-matching.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84cdccb9d8b97ac53fbee33155fdf4c908a56842a506ebcf26527df803b4cdb1
products:
  - Salesforce Platform
---
# Routers and Route Matching

To set up client-side LWR routing, **you have to create a router**. In this section, you'll learn the basics of routers and how they use route matching to change what users see in the browser.

## Routers

A router is a piece of code that manages client-side navigation changes. All navigation events flow through a router for processing.

To create a router, you can either:

- use the [Router Module Provider](https://developer.salesforce.com/docs/platform/lwr/guide/lwr-create-router.md#router-module-provider) to generate a router based on a static JSON file. This method is appropriate for most use cases.

- use the [createRouter() API](https://developer.salesforce.com/docs/platform/lwr/guide/lwr-create-router.md#createrouter) to create and initialize a router based on a JSON configuration object. This method is appropriate for more sophisticated use cases.

### Route Definitions

The most important part of a router configuration object or file are its **route definitions**. A router uses route definitions to evaluate incoming navigation events. If an incoming location matches one of its route definitions, the navigation event is accepted, and the browser updates the displayed content. This process is called [**route matching**](#route-matching).

There are two types of route definition objects. The object type depends on which tool you use to configure the router.

|                             | Router Module Provider                                                                                                                  | `createRouter()` API                                                                                                  |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| **Route Definition Object** | [`LwrConfigRouteDefinition`](https://developer.salesforce.com/docs/platform/lwr/references/csr-reference/lwrconfigroutedefinition.html) | [`RouteDefinition`](https://developer.salesforce.com/docs/platform/lwr/references/csr-reference/routedefinition.html) |

A route definition contains a URI and a page reference that both point to the same page of an app.

#### URI

A URI is a location specified in string form in a browser's address bar. It's captured by the router via the [`popstate` event](https://developer.mozilla.org/en-US/docs/Web/API/Window/popstate_event). Here's an example of a URI:

```
https://www.somewhere.com/animals/abc?view=compact&dark-mode
```

In this example, `view` and `dark-mode` are **query parameters**. The `view` parameter has the `compact` string literal value.

**note:** A URL is a type of URI.

#### Page Reference

A page reference is a location specified in JSON form. The [`navigate()` API](https://developer.salesforce.com/docs/platform/lwr/references/csr-reference/navigate.html) passes navigation events to the router in the form of a [`PageReference` object](https://developer.salesforce.com/docs/platform/lwr/references/csr-reference/pagereference.html).

This `PageReference` object is equivalent to the above URI.

```
{
    "type": "animal_page",
    "attributes": {
        "animalId": "abc"
    },
    "state": {
        "view": "compact",
        "dark-mode": ""
    }
}
```

## Route Matching

A router uses the following rules to determine whether an incoming location change is a valid match for a route definition.

### URI Route Matching Rules

To successfully match an incoming URI with a route definition's URI:

- The incoming URI has to have all the query parameter names used in the route definition URI.
- The incoming URI has to have all the string literal values for query parameters that are used in the route definition URI.
  - Case sensitivity only applies to literal query **values**. Matching can be case insensitive if `caseSensitive` isn’t specified in the [`RouteDefinition`](https://developer.salesforce.com/docs/platform/lwr/references/csr-reference/routedefinition.html).
  - Case sensitivity always applies to the query key, regardless of `caseSensitive` settings.
- The order of the query parameters in the URL doesn’t matter.

### Page Reference Route Matching Rules

For navigating by `PageReference`, the following rules apply:

- Every property specified must be defined.
- String literal values in the route definition and the PageReference must be identical.
- Every RegEx pattern must be matched.
- Extra state properties are allowed.
- Extra attribute properties are not allowed (and cause the match to fail).

### Route Matching Example

Say you have a recipe website with a page for an apple pie recipe. Here’s an example `RouteDefinition` for the apple pie page:

```
{
    id: 'apple-pie',
    uri: '/recipes/:category/:recipeId?units=:units&lang=en-us',
    // The query parameter "units" is bound to a dynamic value.
    // The query parameter "lang" is bound to the string literal "en-us".

    patterns: {
        recipeId: '^[0-9]{3}$',    // RegEx requiring that "recipeId" must be a 3 digit number
    },
    page: {
        type: 'recipe_page',       // Matching page references must be of type "recipe_page"
        attributes: {
            recipeId: ':recipeId', // The "recipeId" attribute is bound to the dynamic ":recipeId" path parameter
            cat: ':category',      // The "cat" attribute is bound to the dynamic ":category" path parameter
            units: ':units',       // The "units" attribute is bound to the dynamic ":units" query parameter
        },
        state: {
            code: 'abc123',        // Hard-coded state literal
        },
    },
    handler: () => import('my/recipeHandler'),
}
```

This URI and page reference **match** the page’s `RouteDefinition`:

```
// URI -> https://www.somewhere.com/recipes/desserts/010?units=metric&lang=en-us&extra=foo
  // Same recipeId (010).
  // Matching query parameter (units). Matching query parameter and value (lang=en-us).
  // Extra query parameter (extra) is allowed.

// page reference:
{
    "type": "recipe_page", // Type matches
    "attributes": {
        // all bound attributes have values
        "recipeId": "010", // the "recipeId" matches the pattern
        "cat": "desserts",
        "units": "metric"
    },
    "state": {
        "code": "abc123", // the state literal matches
        "extra": "foo"    // extra state properties are allowed
    }
}
```

This URI and page reference **don’t match** the `RouteDefinition`:

```
// URI -> https://www.somewhere.com/r/desserts/no?ylang=ja-jp
  // recipeId ("no") DOES NOT match. Missing the units query parameter. "lang" query literal ("ja-jp") DOES NOT match.

// page reference:
{
    "type": "blank_page", // type DOES NOT match
    "attributes": {
        "recipeId": "abc",  // the "recipeId" DOES NOT match the pattern
        "extra": "bad"     // extra attributes ARE NOT allowed
        // the "cat" and "units" attributes are missing
    },
    "state": {
        "code": "fail"     // the state literal IS NOT equal
    }
}
```

## Next Steps

What happens after a router matches an incoming location change to a route definition? Check out [Route Handler Modules](https://developer.salesforce.com/docs/platform/lwr/guide/lwr-route-handler-modules.md) to learn more.
