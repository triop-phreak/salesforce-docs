---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af60d704ca495761d5d36a02d8123f3dedc1680347647006090ff108617f73a6
title: Setting Attributes Inherited from a Super Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref/ref-tag-set-attr-super.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-tag-set-attr-super.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 863ac68071637f533a9aeb769c7392b362d0cf548f6ba73f481c41f5b50c973b
products:
  - Salesforce Platform
---

# Setting Attributes Inherited from a Super Component

Use `<aura:set>` in the markup of a sub component to set the value of an inherited attribute.

Let's look at an example. Here is the `c:setTagSuper` component.


```nolang
<!--c:setTagSuper-->
<aura:component extensible="true">
    <aura:attribute name="address1" type="String" />
    setTagSuper address1: {!v.address1}<br/>
</aura:component>

```

`c:setTagSuper` outputs:

```nolang
setTagSuper address1:
```

The `address1` attribute doesn't output any value yet as it hasn't been set.

Here is the `c:setTagSub` component that extends `c:setTagSuper`.


```nolang
<!--c:setTagSub-->
<aura:component extends="c:setTagSuper">
    <aura:set attribute="address1" value="808 State St" />
</aura:component>

```

`c:setTagSub` outputs:

```nolang
setTagSuper address1: 808 State St
```

`sampleSetTagEx c:setTagSub` sets a value for the `address1` attribute inherited from the super component, `c:setTagSuper`.

**warning:** This usage of `<aura:set>` works for components and abstract components, but it doesn’t work for interfaces. For more information, see [Setting Attributes Inherited from an Interface](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-tag-set-attr-intf.md).

If you’re using a component by making a reference to it in your component, you can set the attribute value directly in the markup. For example, `c:setTagSuperRef` makes a reference to `c:setTagSuper` and sets the `address1` attribute directly without using `aura:set`.


```nolang
<!--c:setTagSuperRef-->
<aura:component>
    <c:setTagSuper address1="1 Sesame St" />
</aura:component>

```

`c:setTagSuperRef` outputs:


```nolang
setTagSuper address1: 1 Sesame St

```

**See Also**  


-   [Component Body](https://developer.salesforce.com/docs/platform/aura-platform/components/components-body.md)
-   [Inherited Component Attributes](https://developer.salesforce.com/docs/platform/aura-platform/oo/oo-cmp-attributes.md)
-   [Setting Attributes on a Component Reference](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-tag-set-cmp-ref.md)

