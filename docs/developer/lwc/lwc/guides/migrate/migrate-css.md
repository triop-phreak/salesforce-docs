---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c1b4e00817987419aad1de79964498d9d574dd91ba0d87659ea83fa5715d071
title: Migrate CSS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/migrate/migrate-css.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/migrate-css.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 505a2b858a37f3e78612246c9cd280cb0bc418988e85e80300d9903b19f32502
products:
  - Salesforce Platform
---
# Migrate CSS

Lightning web components use standard CSS syntax. Remove the proprietary `THIS` class that Aura components use.

Here's a CSS file for an Aura component.

```css
.THIS .red {
  background-color: red;
}

.THIS .blue {
  background-color: blue;
}

.THIS .green {
  background-color: green;
}
```

## Remove `THIS` Keyword

The CSS file for the migrated Lightning web component is identical except for the removal of `THIS`.

```css
.red {
  background-color: red;
}

.blue {
  background-color: blue;
}

.green {
  background-color: green;
}
```

## Migrate CSS for Lightning Base Components

Migrating the CSS file is currently not supported across all base components. Let’s say you are migrating the following `lightning:button` Aura markup.

```xml
<lightning:button label="Reset" class="buttonColor buttonText"/>
```

The `lightning:button` uses the following CSS selectors.

```css
.THIS .buttonColor {
  background-color: red;
}

.THIS .buttonText {
  color: lightgray;
}
```

When you use the `lightning-button` base component, the custom classes are applied to the outer elements of the component, which means that the following `lightning-button` markup doesn’t display the expected styling.

```html
<!-- Custom styling does not work here -->
<lightning-button label="Reset" class="buttonColor buttonText"></lightning-button>
```

**note:** Your custom CSS is automatically scoped to your own component to prevent styling of a base component’s internals. We recommend that you use Lightning Design System classes or the variants on a base component where possible.

In this case, we recommend that you use the variant attribute on `lightning-button`. For example, use the `destructive` variant to make the background color red.

```html
<lightning-button label="Reset" variant="destructive"></lightning-button>
```

Let’s take a look at another example where migrating CSS can work for a base component. For example, you have the following `lightning:formattedAddress` markup.

```xml
<div class="mailingAddress">
  <lightning:formattedAddress
    street="1 Market St."
    city="San Francisco"
    country="US"
    province="CA"
    postalCode="94105"
  />
</div>
```

The component uses the following CSS selectors.

```css
.THIS .mailingAddress a {
  color: red;
}
```

Use the `class` attribute to apply the custom styling.

```html
<!-- Custom styling works here -->
<lightning-formatted-address
  class="mailingAddress"
  street="121 Spear St."
  city="San Francisco"
  country="US"
  province="CA"
  postal-code="94105"
></lightning-formatted-address>
```

```css
.mailingAddress {
  color: red;
}
```

**See Also**

- [Style Components with CSS Stylesheets](https://developer.salesforce.com/docs/platform/lwc/create/css/create-components-css.md)
