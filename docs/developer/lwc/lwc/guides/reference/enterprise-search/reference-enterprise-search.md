---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d89882c2ce40a5a489992692d088000020b27522c3dbe2538727e3c78276c733
title: lightning/enterpriseSearchApi Module
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/enterprise-search/reference-enterprise-search.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-enterprise-search.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 998c8ce2657246835d0ba5bfe9d207d160c81849f995f22a1271b4a9c5980961
products:
  - Salesforce Platform
---
# `lightning/enterpriseSearchApi` Module

Embed Agentforce Coworker search capabilities in your app. These wire adapters return keyword search results, suggestions as a user types, configured data sources, and the searchable objects in each source.

- [`getEnterpriseSearchResults`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-enterprise-search-results.md)
- [`getEnterpriseSearchSuggestions`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-enterprise-search-suggestions.md)
- [`getEnterpriseSearchSources`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-enterprise-search-sources.md)
- [`getEnterpriseSearchSourceObjects`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-enterprise-search-source-objects.md)

## Prerequisites

Confirm these prerequisites before you use the wire adapters.

- [Turn on Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-turn-on-infrastructure.html)
- [Add user access in Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-manage-user-access.html)
- [Create a custom Query Configuration in Setup from Search Manager](https://help.salesforce.com/s/articleView?id=ai.search_manager_configure.htm)
- [Provide object and record access to users](https://help.salesforce.com/s/articleView?language=en_US&id=platform.security_data_access.htm)

For authenticated internal users, the adapters use the authenticated REST path automatically. For guest users on an LWR Experience Cloud site, see [Enterprise Search with Guest Users](#guest-and-portal-users).

## Query Configuration

Results, Suggestions, and Source Objects adapters accept an optional `configurationName` parameter that selects a Query Configuration from Search Manager. When omitted, these adapters use `GLOBAL_SEARCH_BAR`, which applies the Einstein Global Search Bar configuration for the current user's profile.

**important:** Unauthenticated guest users must pass a custom `configurationName` on Suggestions and Source Objects requests. Don't use `GLOBAL_SEARCH_BAR` for guest requests.

## Guest and Portal Users

Enterprise Search APIs behave differently depending on the Experience Cloud site user context and support varies by adapter.

### Unauthenticated Guest Users

Guest users visit an Experience Cloud site without logging in. Pass a custom `configurationName` on Suggestions and Source Objects requests for guest users.
Guest support is limited.

- **Supported adapters**: `getEnterpriseSearchSuggestions`, `getEnterpriseSearchSources`, `getEnterpriseSearchSourceObjects`
- **Not supported**: `getEnterpriseSearchResults`
- **Site support**: Guest adapters work in both Aura and LWR Experience Cloud sites

### Portal Users

Portal users are authenticated external users, such as Customer Community or Partner Community users. All adapters are supported for portal users with standard configuration options.

## Syntax

The **Syntax** sections use TypeScript formatting to make the API syntax easier to understand.

```javascript
getEnterpriseSearchResults(resultsRequest: EnterpriseSearchRequest): Promise<EnterpriseSearchResults>
```

Optional parameters are appended with `?` like `configurationName?: string`. For more information, see the [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/functions.html).

**note:** [TypeScript support](https://developer.salesforce.com/docs/platform/lwc/guide/ts.html) is in developer preview. We're working on adding type definitions for components and modules in the `lightning` namespace.


**See Also**

- [Understand the Wire Service](https://developer.salesforce.com/docs/platform/data/data-wire-service-about.md)
- [Handle Errors in Lightning Data Service](https://developer.salesforce.com/docs/platform/data/data-error.md)
