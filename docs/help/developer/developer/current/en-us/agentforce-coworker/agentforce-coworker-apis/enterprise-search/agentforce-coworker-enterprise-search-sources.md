---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94a6bca47057465d89f18b62f3b1b77d153196ac627fc1651e6d09bff7ca0e6a
title: Get Sources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-coworker/agentforce-coworker-apis/enterprise-search/agentforce-coworker-enterprise-search-sources.md
canonical_url: https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-enterprise-search-sources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad93f204182d89031c5485c6014fcc8622aa3a852f674db507dc71b21c065dbc
products:
  - Agentforce
---
# Get Sources

List the search sources configured for Agentforce Coworker. Use the returned API names to scope Results and Suggestions requests. For federated sources, the response also includes the current user’s authentication status.

Unauthenticated guest users can call this resource on an LWR Experience Cloud site with Agentforce Coworker turned on. Authenticated portal users are also supported. See [Guest and Portal Users](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-enterprise-search-guest-and-portal-users.md).

## HTTP Request

```http
GET /services/data/v68.0/connect/search/enterprise/sources
```

This resource doesn’t accept a `configurationName` parameter.

## Response Body

| Property         | Type   | Description                                                                                             |
| ---------------- | ------ | ------------------------------------------------------------------------------------------------------- |
| `sources`        | Array  | Configured Enterprise Search sources.                                                                   |
| `apiName`        | String | API name of the source. Use this value as `apiName` in a `Source` scope item.                           |
| `label`          | String | Human-readable label.                                                                                   |
| `themeInfo`      | Object | Color and icon URL for UI rendering.                                                                    |
| `connectionInfo` | Object | Connection details for federated sources. `null` for non-federated sources such as `__CRM__` and Slack. |

## Example Response

```json
{
  "sources": [
    {
      "apiName": "__CRM__",
      "connectionInfo": null,
      "label": "Salesforce",
      "themeInfo": {
        "color": null,
        "iconUrl": "https://example.my.salesforce.com/img/sentos/connectors/Salesforce.svg"
      }
    },
    {
      "apiName": "FederatedSearchGoogleCalendar_bc61d4a9_3dcc_4e65_86aa_a50a105b1b81",
      "connectionInfo": {
        "authenticated": true,
        "externalCredential": "FederatedSearchGoogleCalendar_bc61d4a9_3dcc_4e65_86aa_a50a105b1b81",
        "principalName": "PerUser",
        "principalType": "PerUserPrincipal"
      },
      "label": "Google Calendar"
    }
  ]
}
```

## Connection Info Fields

For federated sources, `connectionInfo` describes the current user’s authentication state.

| Field                | Description                                                             |
| -------------------- | ----------------------------------------------------------------------- |
| `authenticated`      | Whether the current user is authenticated to the federated source.      |
| `externalCredential` | API name of the External Credential used to authenticate to the source. |
| `principalName`      | Principal name used to authenticate to the source.                      |
| `principalType`      | Principal type of the External Credential, such as `PerUserPrincipal`.  |

Use `authenticated` to prompt the user to connect an account before you include that source in a scoped search.

## Lightning Web Component Wire Adapter

Use `getEnterpriseSearchSources` from `lightning/enterpriseSearchApi`. For unauthenticated guest users, this adapter works in both Aura and LWR Experience Cloud sites.

```javascript
import { LightningElement, wire } from "lwc";
import { getEnterpriseSearchSources } from "lightning/enterpriseSearchApi";

export default class MyComponent extends LightningElement {
  sources = [];

  @wire(getEnterpriseSearchSources, {})
  wiredSources({ error, data }) {
    if (error) {
      console.error("Error fetching sources:", error);
      return;
    }
    if (data) {
      this.sources = data.sources || [];
    }
  }
}
```
