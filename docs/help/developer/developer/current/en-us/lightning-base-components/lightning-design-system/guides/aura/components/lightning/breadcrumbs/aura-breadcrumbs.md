---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e95c68066933cb774db67f341fc48d3e0004077aa7331782dafe35bb13e5ac9
title: Breadcrumbs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/breadcrumbs/aura-breadcrumbs.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-breadcrumbs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c00f4bdda01de445b923a7230dbe743346e7935dabe39c364406daa4f8449d16
products:
  - Salesforce Platform
---

# Breadcrumbs

**`lightning:breadcrumbs`**

A hierarchy path of the page you're currently visiting within the website or app.

For Aura components only. For LWC development, use [`lightning-breadcrumbs`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-breadcrumbs.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:breadcrumbs` component is an ordered list that displays the path of a page and helps you navigate back to the parent. Each breadcrumb item is represented by a `lightning:breadcrumb` component. Breadcrumbs are actionable and separated by a greater-than sign.

This component implements styling from [breadcrumbs](https://v1.lightningdesignsystem.com/components/breadcrumbs/) in the Lightning Design System.

For more information, see `lightning:breadcrumb`.

## Accessibility

`lightning:breadcrumbs` renders with `role="navigation"`, which is a landmark role that enables screen readers to provide keyboard navigation to the links on the breadcrumbs. The `aria-label="Breadcrumbs"` also informs screen readers the navigation type. Screen readers read both the role and the label description.

If your page includes another navigation landmark besides the breadcrumbs, you can use a different label for the other navigation landmark. Updating the `aria-label` property on `lightning:breadcrumbs` is currently not supported.

The last breadcrumb item usually corresponds to the current page a user is viewing. This breadcrumb item renders with `aria-current="page"`, which is announced by the screen reader as the current page within a set of navigation links.



**Specifications**



