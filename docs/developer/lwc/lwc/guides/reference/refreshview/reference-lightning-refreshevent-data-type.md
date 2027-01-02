---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f87b7093b8972521c55e5e87421e45ca1948dd85a39deedf8e22fbd02cd323d5
title: RefreshEvent Properties
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/refreshview/reference-lightning-refreshevent-data-type.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-refreshevent-data-type.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 818be2eccb5ca7b4f691fa7aad12f95a1f238157c59c50a39797ba786896d14b
products:
  - Salesforce Platform
---
# RefreshEvent Properties

An event that is sent when a module signals a refresh to a container. The `RefreshEvent` properties are as follows.

| Property Name | Type   | Value | Description                                                                                          |
| ------------- | ------ | ----- | ---------------------------------------------------------------------------------------------------- |
| `bubbles`     | String | true  | This event bubbles.                                                                                  |
| `composed`    | String | true  | This event propagates outside the template in which it was dispatched.                               |
| `cancelable`  | String | true  | This event has default behavior that can be canceled. You can call `preventDefault()` on this event. |

See [Signal a Refresh with RefreshEvent](https://developer.salesforce.com/docs/platform/data/refreshview/data-refreshview-api.md#signal-a-refresh-with-refreshevent) for more details on using `RefreshEvent`.

**See Also**

- [Use RefreshView API](https://developer.salesforce.com/docs/platform/data/refreshview/data-refreshview-api.md)
- [RefreshView API Example](https://developer.salesforce.com/docs/platform/data/refreshview/data-refreshview-example.md)
