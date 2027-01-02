---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9d3f44d5e77c6253264422f9f8bb5f89518e38923c8224fb50a194fba21cb2d
title: Scroller Wrapper (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ui/scrollerWrapper/ui-scroller-wrapper.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ui-scroller-wrapper.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aaa5eed7de5e5e65664d9e8c11f19e7d02447d02452083e2c0913ae301072d8a
products:
  - Salesforce Platform
---
# Scroller Wrapper (Deprecated)

**`ui:scrollerWrapper`**

Deprecated. We recommend migrating to Lightning Web Components and using native scrolling in the Salesforce app.

**For Use In**

Salesforce Mobile App


**Develop**


## Deprecation Guidelines

We recommend using [Lightning Web Components](https://developer.salesforce.com/docs/component-library/documentation/en/lwc) whenever possible. When migrating to Lightning Web Components, use native scrolling in the Salesforce app.

## Usage Overview (Deprecated)

`ui:scrollerWrapper` creates a container that enables native scrolling in the Salesforce app. This component enables you to nest more than one scroller inside the container. Use the `class` attribute to define the height and width of the container. To enable scrolling, specify a height that's smaller than its content.

Use `ui:scrollerWrapper` for vertical scrolling. This component does not support horizontal scrolling.

This example creates a scrollable area with a height of 300px.

```xml
<aura:component>
  <ui:scrollerWrapper class="scrollerSize">
    <!--Scrollable content here -->
  </ui:scrollerWrapper>
</aura:component>
```

```css
/** CSS **/
.THIS.scrollerSize {
  height: 300px;
}
```

The Lightning Design System `scrollable` class isn't compatible with native scrolling on mobile devices. Use `ui:scrollerWrapper` if you want to enable scrolling in the Salesforce app.

## Usage Considerations

In Google Chrome on mobile devices, nested `ui:scrollerWrapper` components are not scrollable when `border-radius` CSS property is set to a non-zero value. To enable scrolling in this case, set `border-radius` to a non-zero value on the outer `ui:scrollerWrapper` component.

Here is an example.

```xml
<aura:component>
  <ui:scrollerWrapper class="outerScroller">
    <!-- Scrollable content here -->
    <ui:scrollerWrapper class="innerScroller">
      <!-- Scrollable content here -->
    </ui:scrollerWrapper>
    <!-- Scrollable content here -->
  </ui:scrollerWrapper>
</aura:component>
```

```css
/** CSS **/
.THIS.outerScroller {
  /* fix innerScroller not scrollable */
  border-radius: 1px;
}
.THIS.innerScroller {
  /* make innerScroller rounded */
  border-radius: 10px;
}
```



**Specifications**



