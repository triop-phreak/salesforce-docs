---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92837df72c8fe7f93c950ea8613466b4e834561b0a5705333d83a32a769e0bfb
title: getState Method
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/dashboard-component/guides/bi-dbcomp-getstatemethod.md
canonical_url: https://developer.salesforce.com/docs/analytics/dashboard-component/guide/bi-dbcomp-getstatemethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dbb0d7fd5d421996dd8a0dba76a99e315217de17cc9d94a9526eef2feae01e12
products:
  - CRM Analytics
---
# getState Method

Use the `getState` method to retrieve the current state of the rendered Aura component for CRM Analytics dashboards.

## Arguments

| Argument Name | Description                                                                                                                                     |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `config`      | The configuration for the `getState` call. This value is a JSON object that sets parameters for the call. For `getState`, the `config` is `{}`. |
| `callback`    | The callback function to handle the `getState` payload response. See the next section for a basic `callback` example.                           |

## Payload

| Payload attributes | Description                                                                                   |
| ------------------ | --------------------------------------------------------------------------------------------- |
| `pageId`           | The current `pageId` of the dashboard.                                                        |
| `state`            | The dashboard state. The state contains `datasets`, `sObjects`, `sourceObjects`, and `steps`. |

## Example

Add your implementation of the `getState` call into the controller.js for your Aura component.

```javascript
({
  getState: function (component, event, helper) {
    var dashboard = component.find("myDashboard");
    var config = {};

    dashboard.getState(config, function (result, error) {
      if (error) {
        console.warn("getState error: ", error);
      }
      if (result) {
        component.set("v.dashboardState", JSON.stringify(result, null, 4));
      }
    });
  },
});
```

In this example, the `callback` function handles success and error responses by setting component attributes with the response result. The `getState` result is passed to the component’s `dashboardState` attribute as a JSON string.

The callback result contains the payload with the `pageId` and the `state` attributes. Here’s a sample callback result.

```json
{
  "payload": {
    "pageId": "#xxx##xx-x###-##xx-#x##-##x##x#x##x#",
    "state": {
      "datasets": {},
      "sObjects": {},
      "steps": {
        "Step_1": {
          "values": [],
          "metadata": {
            "groups": ["Field1__c"]
          }
        }
      }
    }
  }
}
```

**See Also**

- [`setState` Method](https://developer.salesforce.com/docs/analytics/dashboard-component/guide/bi-dbcomp-setstatemethod.md)
- [`refresh` Method](https://developer.salesforce.com/docs/analytics/dashboard-component/guide/bi-dbcomp-refreshmethod.md)
