---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 526a1c9fbefc9b7f2ee1d6ef9e48e77f98cf6a55811d10849033e5d8d5665818
title: Migrate Facets
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/migrate/migrate-facets.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/migrate-facets.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d37549b8652102d0cf08519d936df8065847de649a4586323377bbf7c35bcd12
products:
  - Salesforce Platform
---
# Migrate Facets

Migrate a facet in an Aura component to a slot in a Lightning web component.

A facet in an Aura component is an attribute with a type of `Aura.Component[]`. For example:

```html
<aura:component>
  <aura:attribute name="firstName" type="Aura.Component[]" />
  <aura:attribute name="lastName" type="Aura.Component[]" />

  <p>First Name: {!v.firstName}</p>
  <p>Last Name: {!v.lastName}</p>
</aura:component>
```

In a Lightning web component, we use slots instead of the facets. This template defines two named slots.

```html
<!-- namedSlots.html -->
<template>
  <p>First Name: <slot name="firstName">Unknown</slot></p>
  <p>Last Name: <slot name="lastName">Unknown</slot></p>
</template>
```

This code consumes the `<c-namedslots>` component.

```html
<!-- slotsWrapper.html -->
<template>
  <c-named-slots>
    <span slot="firstName">Willy</span>
    <span slot="lastName">Wonka</span>
  </c-named-slots>
</template>
```

This HTML is the rendered output.

```html
<p>First Name: <span>Willy</span></p>
<p>Last Name: <span>Wonka</span></p>
```

**See Also**

- [Pass Markup into Slots](https://developer.salesforce.com/docs/platform/lwc/create/create-components-slots.md)
- [Compose Aura Components from Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/interop/interop-aura-composition.md)
