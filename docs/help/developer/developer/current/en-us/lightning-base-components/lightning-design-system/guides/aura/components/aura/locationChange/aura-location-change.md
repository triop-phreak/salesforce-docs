---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e67407794935a5aecf5b03cc8c3d765d8f138fd4250138c0c40a2f29e1fef323
title: Location Change
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/aura/locationChange/aura-location-change.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-location-change.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: def80a01124fa080bb3f2999f7dd9e9f458bda381f89e910e255e86dbdd92690
products:
  - Salesforce Platform
---
# Location Change

**`aura:locationChange`**

Indicates that the hash part of the url in the brower's location bar has been modified.


**Develop**


This event is fired when the hash part of the URL has changed. Handle this event using the `aura:handler` tag.

```xml
<aura:handler event="aura:locationChange" action="{!c.update}" />
```

This client-side controller handles the `aura:locationChange` event.

```javascript
({
  update: function (component, event, helper) {
    // Get the new hash from the event
    var loc = event.getParam("token");
    // Do something else
  },
});
```

Although `aura:locationChange` tracks changes to the hash fragment in a URL, it’s not useful for tracking navigation in Lightning Experience and Salesforce mobile app.



**Specifications**

## Attributes

| Name          | Description                                                                                       | Type   | Default | Required |
| ------------- | ------------------------------------------------------------------------------------------------- | ------ | ------- | -------- |
| `querystring` | The query string portion of the hash that is stripped off and applied to the event as parameters. | string |         |          |
| `token`       | The new hash part of the url.                                                                     | string |         |          |


