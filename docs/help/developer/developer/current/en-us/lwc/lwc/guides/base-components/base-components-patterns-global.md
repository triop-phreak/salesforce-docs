---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32281c8b2293867e17d9b2e5089c59a30a2a27c281951d2678a70f3ced752926
title: Use a Base Component with Global Attributes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/base-components/base-components-patterns-global.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/base-components-patterns-global.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df7b2aacbe0da6e989416339235a3b4c5157216cd257ba440022a9240c3dbebd
products:
  - Salesforce Platform
---
# Use a Base Component with Global Attributes

As base components use many of the visual elements that come with HTML, they can use the [global attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes) that are common to HTML elements.

**note:** While global attributes are common to all HTML elements, they may have no effect on some elements. Similarly, some global attributes have no effect on or don't apply to a base component.

## Global Attribute Support

Some global attributes have no effect on or don't apply to a base component.
For example, the `lightning-button` Specification tab lists out several global attributes - `name`, `type`, `value` - that are consistent with the [`<button>` HTML element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#attributes). However, global attributes such as `autofocus` aren't supported on `lightning-button` as they don't get passed down to the `<button>` element in the base component.

Base components can use a global attribute and surface it as a public property under a different attribute name. This technique is often used if the base component is made up of several HTML elements that use the same attribute values.

Let's take a look at the [`lightning-badge`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-badge) base component, which composes multiple `<span>` elements and an `<svg>` element for icon support. Based on its internal logic, `lightning-badge` can display text without an icon or text with an icon. So you may expect that [the `title` global attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img#the_title_attribute) for hover text applies to the icon.

```html
<!-- If you do this -->
<lightning-badge label="Alpha" icon-name="standard:event" title="Event"></lightning-badge>
```

However, if you apply `title` on `lightning-badge`, it applies only to the `lightning-badge` wrapper element, and not on the icon.


```html
<!-- You get this in the DOM -->
<lightning-badge title="Event" class="slds-badge">
  <span class="slds-badge__icon slds-badge__icon_left">
    <span class="slds-icon_container slds-current-color">
      <!--Icon markup here -->
    </span>
  </span>Alpha
</lightning-badge>
```

In this case, `lightning-badge` surfaces an `icon-alternative-text` attribute and passes it down to the `title` attribute internally. So you use the `icon-alternative-text` attribute to get hover text on `lightning-badge`.

```html
<!-- Do this instead -->
<lightning-badge
  label="Alpha"
  icon-name="standard:event"
  icon-alternative-text="Alpha Event"
></lightning-badge>
```

Using the `icon-alternative-text` attribute passes down the value to the `title` attribute for the icon.


```html
<!-- You get this in the DOM -->
<lightning-badge class="slds-badge">
  <span class="slds-badge__icon slds-badge__icon_left">
    <span title="Alpha Event" class="slds-icon_container slds-current-color">
      <!-- Icon markup here -->
    </span>
  </span>Alpha
</lightning-badge>
```

To verify which attributes are supported, we recommend that you review the [specification](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-badge?type=Specifications and the [reference documentation](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-badge?type=Develop) of the base component you're working with.

**note:** You can see how a base component renders in the DOM to understand its expected behavior. But don’t rely on any internal markup or CSS classes of a base component because they can change in future releases.

## Pass a Class to a Base Component

Passing in a custom class or an SLDS utility class using the class attribute applies the class to the wrapper element on the base component.


```html
<!-- If you do this -->
<lightning-button
  label="Submit"
  onclick={handleClick}
  class="slds-m-left_x-small other-custom-class"
></lightning-button>
```

While the internal elements of the base component maintains its SLDS classes, the classes you added via the `class` attribute are appended to the outer `lightning-button` element.

```html
<!-- You get this in the DOM -->
<lightning-button class="slds-m-left_x-small other-custom-class">
  <button
    type="button"
    class="slds-button 
        slds-button_neutral"
  >
    Submit
  </button>
</lightning-button>
```

**note:** You can see how a base component renders in the DOM to understand its expected behavior. But don’t rely on any internal markup or CSS classes of a base component because they can change in future releases.

To understand which attributes are supported, including ARIA attributes for accessibility support, review the base component's [reference documentation](https://developer.salesforce.com/docs/platform/lwc/get-started/get-started-component-library.md).

**See Also**

- [Use a Base Component in Markup](https://developer.salesforce.com/docs/platform/lwc/guide/base-components-patterns.md)
- [Style Components with Lightning Design System](https://developer.salesforce.com/docs/platform/lwc/create/css/create-components-css-slds.md)
- [Anti-Patterns for Styling Components](https://developer.salesforce.com/docs/platform/lwc/create/css/create-components-css-antipatterns.md)
- [Access HTML Global Attributes in JavaScript](https://developer.salesforce.com/docs/platform/lwc/js-props/js-props-names.md)
