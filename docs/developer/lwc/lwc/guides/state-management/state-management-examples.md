---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b506c8640dacbd67ea52db56acc50063c55e25c4fe54875c3f92e7e69309fb36
title: State Management Examples
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/state-management/state-management-examples.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/state-management-examples.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3855a2fe00bd3310184118b80f3a87d495e6aab5b84c1d5636cbf5d8548edf86
products:
  - Salesforce Platform
---
# State Management Examples

Often the best documentation for code-based features is examples of those features in use. State management has a dedicated repository on GitHub with several example implementations. You can find the repo under the `forcedotcom` org:

[https://github.com/forcedotcom/state-management](https://github.com/forcedotcom/state-management)

The repo currently contains two examples.

## Example: `platform-state-managers`

This simple example provides a minimal implementation of a state manager. It demonstrates how to define a state manager, how to use it to retrieve Salesforce metadata and data, and how to show state manager data in your LWC user interface.

This example also demonstrates how to compose nested state managers, by using the `lightning/stateManagerRecord` and `lightning/stateManagerLayout` state managers. These built-in state managers wrap related UI API calls, providing an alternative to calling them directly, or via `@wire`.

## Example: `simple-store`

This example is more complex. It provides a set of related components that demonstrate using a state manager to maintain the state of a shopping cart in a simple online store.

Rather than retrieving data from Salesforce, it shows how to build and manipulate local data that isn't ready to be sent to a server yet, but still needs coherent logic to ensure that correct, always current information is used or shown.

## Example: `opportunitiesStateManager` in LWC Recipes

An additional example is available in the [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo.

- [`opportunitiesStateManager`](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/opportunitiesStateManager) module
- [`opportunitiesList`](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/opportunitiesList) component
- [`opportunitiesSummary`](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/opportunitiesSummary) component
