---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f9686841fd095cb06175a26fbdc5967b0d852f9bec7d37c567241138bf12534
title: Message (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ui/message/ui-message.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ui-message.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de44fdc115bf2a16f64f77b0e2525df345ca2121f29e25912c9b65f141f742fc
products:
  - Salesforce Platform
---
# Message (Deprecated)

**`ui:message`**

Deprecated as of API version 47.0. We recommend migrating to Lightning Web Components and using the `lightning/platformShowToastEvent` or `lightning/toast` module.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


## Deprecation Guidelines

We recommend using [Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.html) whenever possible. When migrating to Lightning Web Components, use [lightning/platformShowToastEvent](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-platform-show-toast-event.html) or [lightning/toast](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-toast.html).

For more information, see [Aura Components in the ui Namespace Are Deprecated](https://help.salesforce.com/articleView?id=release-notes.rn_aura_ui_deprecate.htm&type=5&release=232).

## Usage Overview (Deprecated)

The `severity` attribute indicates a message's severity level and determines the style to use when displaying the message. If the `closable` attribute is set to true, the message can be dismissed by pressing the × symbol. To apply Lightning Design System styling, we recommend that you use `lightning:notificationsLibrary` instead of `ui:message`.

This example shows a confirmation message that can be dismissed.

```xml
<ui:message title="Confirmation" severity="confirm" closable="true">
   This is a confirmation message.
</ui:message>
```



**Specifications**



