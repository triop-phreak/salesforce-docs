---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e04b9ab749a264d805b44f3f1825a3474154961aa7979e006644a374afa2f798
title: Best Practices for State Manager Design
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/state-managers/reference-state-managers-design.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-managers-design.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15af607db67ab726b0592503cddf07facf26bc4c58237d87211ce068fd8981ff
products:
  - Salesforce Platform
---
# Best Practices for State Manager Design

State managers introduce a new approach for pro-code developers to interact with data. State manager composition provides an ideal abstraction for accessing platform data and metadata. The optimal use of state managers, both built-in and your own, is to compose a page- or app-level system of data access. That is, build an [API module component](https://developer.salesforce.com/docs/platform/js/js-share-code.md) that can retrieve and update all of the data needed by the app or page. This abstracts data access into the module, so that your app's components can concentrate on showing the data, user interaction, and other presentation-level concerns.

**note:** These design guidelines are brief. More documentation is in the works.

An example of building a complex state manager for use on a record home-style page is available in [Nested State Manager Example](https://developer.salesforce.com/docs/platform/state-management/state-management-example-nested.md). This state manager is designed to be used at the page level, consolidating the data retrieval and metadata parsing required.

If you're building a standalone component for use in many contexts, [`@wire` adapters](https://developer.salesforce.com/docs/platform/data/data-wire-service.md) are often simpler.

**See Also**

- [Nested State Manager Example](https://developer.salesforce.com/docs/platform/state-management/state-management-example-nested.md)
- [Example: Use a Built-in State Manager](https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-managers-use-example.md)
- _LWC Recipes:_ [Opportunities State Manager](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/opportunitiesStateManager)
- [Use the Wire Service to Get Data](https://developer.salesforce.com/docs/platform/data/data-wire-service.md)
- [Lightning Data Service](https://developer.salesforce.com/docs/platform/data/data-ui-api.md)
