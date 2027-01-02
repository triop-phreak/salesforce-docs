---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20e53b39996adb4a95a84cdc5f0b6e0c5623e393d4f9ca92e1729446e99b08b5
title: Create Styling Hooks for Your Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/css/create-components-css-styling-hooks.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-css-styling-hooks.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e689d28670bb459ae17b5a75d690bdc7daf4c6cb484097562bffe5e24260f7b4
products:
  - Salesforce Platform
---
# Create Styling Hooks for Your Components

To expose styling hooks for your custom components, use CSS custom properties. CSS custom properties also make code easier to read and update.

Document your component's styling hooks as part of your component's API. To change a component's style, a consumer simply sets values for the styling hooks—they don't need to know how you implemented the styles.


To define a CSS custom property in a component's stylesheet, prefix the property with `--`. To insert the value of the property, use `var()`.

```css
:host {
  --important-color: red;
}

.important {
  color: var(--important-color);
}
```

A [CSS custom property](https://developer.mozilla.org/en-US/docs/Web/CSS/--*) inherits its value from its parent component. [Inherited properties](https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/Cascade_and_inheritance) pierce the shadow DOM. Some CSS properties, like color, are also inherited. Because CSS custom properties are inherited, a consumer can set their values at a higher level in the DOM tree and style your component.

These CSS custom properties create styling hooks for two themes: light and dark. Pass the fallback value as an optional second parameter to `var()`.

```css
.light {
  background-color: var(--light-theme-background-color, lightcyan);
  color: var(--light-theme-text-color, darkblue);
}

.dark {
  background-color: var(--dark-theme-background-color, darkslategray);
  color: var(--dark-theme-text-color, ghostwhite);
}
```

**tip:** Experiment with this code in playgrounds at [lwc.dev](https://lwc.dev/guide/css#create-styling-hooks).

**tip:** The [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo has a [stylingHooks](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/stylingHooks) component that demonstrates SLDS styling hooks.

**See Also**

- [Style Components Using Lightning Design System Styling Hooks](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-css-custom-properties.md)
