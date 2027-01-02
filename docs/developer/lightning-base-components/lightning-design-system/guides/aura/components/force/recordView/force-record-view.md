---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 516b10c25701cbe3f1a4645737a5b61858ad72e15d7bcce7e16d2e69b93a7af1
title: Record View
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/force/recordView/force-record-view.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/force-record-view.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b9eb3e01dae2a7990fa3560df6d18e20bbf812bcd721e2419cee37d6ad2bb823
products:
  - Salesforce Platform
---
# Record View

**`force:recordView`**

Generates a view of the specified Salesforce record.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


This component has been superseded by [`lightning:recordViewForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-view-form.html). Alternatively, use `lightning:recordForm` if you want to switch between view and edit modes easily.

A `force:recordView` component represents a read-only view of a record. By default, the record view uses the full layout to display all fields of the record. The type attribute does not support any other value so you don’t need to specify it. Previous versions of this document incorrectly stated that `force:recordView` could display the compact layout.

If you want granular control over displaying of specific fields, we recommend using `lightning:recordViewForm` with `lightning:outputField` instead.

This example shows a record view with a full layout.

```xml
<force:recordView recordId="a02D0000006V8Ov" />
```

You can provide a dynamic ID for the `recordId` attribute using the format `{!v.myObject.recordId}`. To load record data, wire up the container component to an Apex controller that returns the data. See [Working with Salesforce Data](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/data.htm) in the _Lightning Aura Components Developer Guide_ for more information.

This component doesn't fully use the Lightning Design System styling. The layout elements use Lightning Design System styling, but the input fields do not. Use [`lightning:recordViewForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-record-view-form.html) if you want a component that inherits the Lightning Design System styling.



**Specifications**



