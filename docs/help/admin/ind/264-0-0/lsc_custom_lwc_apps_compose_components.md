---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c7af5126f35bc650c5f912f9c9e654144e190f9c2a391b0cda75ed0db495510
title: Multiple Components in an LSC App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_custom_lwc_apps_compose_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_custom_lwc_apps_compose_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bbe5f1680e0441dbd0791b24629f7ce463872c15b36368a9ab674aebd5514c3e
description: In the Life Sciences Cloud mobile app, the Home Page and each tab on a record page support only one Life Sciences Cloud (LSC) app as an inline component. To combine multiple views or actions in one place, nest custom Lightning web components (LWCs) inside a single inline component. The component limit applies only to the LSC app that you add directly to the page or tab, not to the nested components running inside it.
products:
  - Life Sciences
release: "264"
---
# Multiple Components in an LSC App

In the Life Sciences Cloud mobile app, the Home Page and each tab on a record page support only one Life Sciences Cloud (LSC) app as an inline component. To combine multiple views or actions in one place, nest custom Lightning web components (LWCs) inside a single inline component. The component limit applies only to the LSC app that you add directly to the page or tab, not to the nested components running inside it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Make sure that your users have access to all fields and objects that you use in nested LWCs.

## Component Composition

An LSC app inline component is a standard LWC, so it can contain other LWCs. See [Composition](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-compose-intro.html) in the Lightning Web Components Developer Guide.

Design one [parent inline component](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_create_and_add_lwc_as_inline_component_on_record_page.htm&release=264.0.0&type=5 "Make your custom Life Sciences Cloud (LSC) apps accessible to users directly from a record page alongside native components in the Life Sciences Cloud mobile app. Create a custom Lightning web component (LWC) and add it to the record page as an inline component."). Include the `lscMobileInline_` prefix for the API name of the component, and add a`targets` entry in its `js-meta.xml` configuration file. Then, nest child components inside its markup. For example:

```
<c-menu items={items} onselect={handleSelect}></c-menu>
```

Data flows one way, from parent to child. The parent component passes data down to each child component through the child's public properties, which the child exposes with the `@api` decorator. To send information back up, a child component dispatches an event, and the parent component listens for the event and updates its data. A child component doesn't change or directly access the parent component.

Child components don't need the `lscMobileInline_` API name prefix or a `targets` entry in their `js-meta.xml` configuration files.

## Reuse Nested Components Across LSC Apps

Child components are reusable in LSC apps. Build a component one time, such as a list, a card, or a menu, and then nest it in more than one inline LWC. Each parent component controls its own placement, data, and layout, and the shared child component provides the common functionality.

#### See Also

- [Create Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-introduction.html)
- [Configure a Component for Lightning App Builder](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-app-builder.html)
- [LSC Apps Offline Support](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_lwc_apps_offline_support.htm&release=264.0.0&type=5 "With LSC Apps offline support, your custom Lightning Web Components (LWCs) resolve data requests from the device's local database when the device is offline.")