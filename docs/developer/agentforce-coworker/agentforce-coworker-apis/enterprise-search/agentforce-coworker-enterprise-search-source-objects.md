---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d75eb545dc457bc4b4962f46c3c835eae3312215c6417fb2eabc469cb646ed3d
title: Get Source Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-coworker/agentforce-coworker-apis/enterprise-search/agentforce-coworker-enterprise-search-source-objects.md
canonical_url: https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-enterprise-search-source-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a55cce7fedbcd01791c51a9ee96097407d86502777cec248b4aa62d8aea802cd
products:
  - Agentforce
---
# Get Source Objects

List the searchable objects in a search source. Use the returned object API names to scope Results and Suggestions requests with Object scope items.

Unauthenticated guest users can call this resource on an LWR Experience Cloud site with Agentforce Coworker turned on. Guest users must pass a custom `configurationName`. Authenticated portal users are also supported. See [Guest and Portal Users](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-enterprise-search-guest-and-portal-users.md).

## HTTP Request

```http
GET /services/data/v68.0/connect/search/enterprise/sources/{sourceApiName}/objects
```

## URI Parameters

| Property        | Type   | Description                                                         |
| --------------- | ------ | ------------------------------------------------------------------- |
| `sourceApiName` | String | API name of the search source. Get this value from the Sources API. |

## Query Parameters

| Property            | Type   | Description                                                                                                                                                                                                 |
| ------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `configurationName` | String | Query Configuration that determines which objects are searchable. Defaults to `GLOBAL_SEARCH_BAR`. Guest and portal users must pass a custom configuration. See Phase 3: Choose a Query Configuration. |

## Response Body

| Property        | Type   | Description                                                                    |
| --------------- | ------ | ------------------------------------------------------------------------------ |
| `objectApiName` | String | API name of the object. Use this value as `apiName` in an `Object` scope item. |
| `label`         | String | Human-readable object label.                                                   |
| `labelPlural`   | String | Human-readable plural object label.                                            |
| `themeInfo`     | Object | Color and icon URL for UI rendering.                                           |

## Example Response

```json
{
  "objects": [
    {
      "label": "Slack Channel",
      "labelPlural": "Slack Channels",
      "objectApiName": "AiSearch__Slack_Channel__aes",
      "themeInfo": {
        "color": null,
        "iconUrl": "https://example.my.salesforce.com/img/sentos/connectors/Slack.svg"
      }
    },
    {
      "label": "Slack Message",
      "labelPlural": "Slack Messages",
      "objectApiName": "AiSearch__Slack_Message__aes",
      "themeInfo": {
        "color": "4a154b",
        "iconUrl": "https://example.my.salesforce.com/img/icon/t4v35/standard/messaging_conversation.svg"
      }
    }
  ]
}
```

## Lightning Web Component Wire Adapter

Use `getEnterpriseSearchSourceObjects` from `lightning/enterpriseSearchApi`. For unauthenticated guest users, this adapter works in both Aura and LWR Experience Cloud sites. The sample below is for an internal user and omits `configurationName`, so it uses `GLOBAL_SEARCH_BAR`. Guest and portal users must pass a custom `configurationName`. See [Guest and Portal Users](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-enterprise-search-guest-and-portal-users.md).

```javascript
import { LightningElement, wire } from "lwc";
import { getEnterpriseSearchSourceObjects } from "lightning/enterpriseSearchApi";

export default class MyComponent extends LightningElement {
  objects = [];

  @wire(getEnterpriseSearchSourceObjects, { sourceApiName: "Slack" })
  wiredObjects({ error, data }) {
    if (error) {
      console.error("Error fetching source objects:", error);
      return;
    }
    if (data) {
      this.objects = data.objects || [];
    }
  }
}
```
