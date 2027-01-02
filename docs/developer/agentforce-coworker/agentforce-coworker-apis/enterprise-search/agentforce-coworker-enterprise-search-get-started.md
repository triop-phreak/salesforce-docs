---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9341b224f92fa25b4206cab252f3474a563a63756257cf63c0115d28424cc762
title: Get Started with Enterprise Search Connect API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-coworker/agentforce-coworker-apis/enterprise-search/agentforce-coworker-enterprise-search-get-started.md
canonical_url: https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-enterprise-search-get-started.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6acdf78af70996cfbc4f71fea949b70b9588573ff83d620b24a4558fdc8ff62
products:
  - Agentforce
---
# Get Started with Enterprise Search Connect API

> **Note:** Enterprise Search Connect API is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Complete these phases before you call a resource. Most callers finish Step 1, use the authenticated REST path in Step 2, and keep the default Query Configuration in Step 3.

## Step 1: Confirm Access

- Agentforce Coworker is turned on in the Salesforce org. See [Turn On Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/agentforce-coworker/agentforce-coworker-setup/agentforce-coworker-turn-on-infrastructure.md).
- The calling user has Agentforce Coworker access. See [Add or Remove User Access in Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/agentforce-coworker/agentforce-coworker-setup/agentforce-coworker-manage-user-access.md).
- The calling user can access the objects and records that you want to search. Agentforce Coworker access alone doesn't grant object or record access.
- By default, Enterprise Search returns Salesforce CRM data. To search Slack, Google, Data Cloud DMOs, or other connected sources, an admin must add those data sources in Agentforce Coworker setup or Search Manager. See [Manage Search Data](https://developer.salesforce.com/docs/data/agentforce-coworker/agentforce-coworker/agentforce-coworker-setup/agentforce-coworker-manage-search-data/agentforce-coworker-a-manage-search-data-home.md).

## Step 2: Choose How to Call the APIs

Internal users, Experience Cloud guest users, and Experience Cloud portal users don't share one request path. If you're calling from an Experience Cloud site, use Guest and Portal Users instead of the URL below. Guest users get only Data Cloud DMO records from Results. Guest REST works only on an LWR site. Portal users call the site webruntime path, not `{MY_DOMAIN}`, and must use the wire adapters for Results and Suggestions.

Authenticated internal users call the Connect REST API:

```text
https://{MY_DOMAIN}/services/data/v68.0/connect/search/enterprise/
```

Replace `{MY_DOMAIN}` with your My Domain URL, such as `example.my.salesforce.com`. Append a resource path such as `results` or `suggestions`.

Experience Cloud site users call the same resources through the site webruntime proxy. See Guest and Portal Users.

On-platform Lightning Web Components can call the same resources with adapters from `lightning/enterpriseSearchApi`:

- `getEnterpriseSearchResults`
- `getEnterpriseSearchSuggestions`
- `getEnterpriseSearchSources`
- `getEnterpriseSearchSourceObjects`

Call a wire adapter only when the current user has access to Enterprise Search APIs. For internal users, wire adapter calls follow the same access rules and API limitations as REST requests. For guest users, wire adapters work in both Aura and LWR sites. `getEnterpriseSearchResults` returns only Data Cloud DMO records. See Guest and Portal Users.

## Step 3: Choose a Query Configuration

Results, Suggestions, and Source Objects accept a `configurationName` that selects a Query Configuration from Search Manager. A Query Configuration defines the objects and fields included in search, and can be scoped to user profiles.

You don't have to create a configuration for internal users. When `configurationName` is omitted, the APIs use `GLOBAL_SEARCH_BAR`, which applies the Einstein Global Search Bar configuration for the current user's profile.

Create a custom configuration only when you need a different object and field set, or when you call Results, Suggestions, or Source Objects as a guest or portal user. Create custom configurations in Setup: **Search Manager** > **Query Configurations** > **Manage Custom Configurations**.

**important:** Guest and portal users must pass a custom `configurationName` on Results, Suggestions, and Source Objects requests. Don't use `GLOBAL_SEARCH_BAR` for those requests. See Guest and Portal Users.

**note:** Federated objects can't be added to a Search Manager Query Configuration.

## Step 4: Identify Your Client on Results Requests

This phase is optional. To help Salesforce attribute traffic and troubleshoot issues, send the `Sforce-Call-Options` header with a client token on Results requests:

```http
Sforce-Call-Options: client=<your-client-name>
```

This header is honored by the Results API. It isn't honored by the Suggestions API. You can add it when you first call Results. It isn't a setup decision you make before you choose a Query Configuration.

## Next: Build a Request

After Steps 1-3, go to the topic for the request you're implementing:

- [Get Suggestions](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-enterprise-search-suggestions.md) - when you show query or record suggestions as a user types.
- [Get Results](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-enterprise-search-results.md) - when you run a keyword search. Add the optional Step 4 header on this request.
- [Get Sources](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-enterprise-search-sources.md) - when you need source API names or federated authentication status to build scope.
- [Get Source Objects](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-enterprise-search-source-objects.md) - when you need object API names in a source to build scope.

## Limits

Enterprise Search API limits follow Connect REST API limits. See [Connect API Limits](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_api.htm) and [Agentforce Coworker Limits and Guidelines](https://developer.salesforce.com/docs/data/agentforce-coworker/agentforce-coworker/agentforce-coworker-about/agentforce-coworker-limits-and-guidelines.md).

## See Also

- [Get Results](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-enterprise-search-results.md)
- [Get Suggestions](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-enterprise-search-suggestions.md)
- [Get Sources](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-enterprise-search-sources.md)
- [Get Source Objects](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-enterprise-search-source-objects.md)
- [Guest and Portal Users](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-enterprise-search-guest-and-portal-users.md)
- [Agentforce Coworker Limits and Guidelines](https://developer.salesforce.com/docs/data/agentforce-coworker/agentforce-coworker/agentforce-coworker-about/agentforce-coworker-limits-and-guidelines.md)
