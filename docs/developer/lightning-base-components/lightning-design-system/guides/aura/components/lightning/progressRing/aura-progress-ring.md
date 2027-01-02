---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef872edfe490e6e657354a59ad614f3987d6a6e45c9eaecf4a60a83c0c9edda5
title: Progress Ring
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/progressRing/aura-progress-ring.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-progress-ring.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a646e29046f3765fcf2d2431c9889632972f9ed18ab4d5439990eb40ee8d86de
products:
  - Salesforce Platform
---

# Progress Ring

**`lightning:progressRing`**

Displays a circular progress indicator to provide feedback about an action or process. This component requires API version 48.0 and later.

For Aura components only. For LWC development, use [`lightning-progress-ring`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-progress-ring.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:progressRing` component shows a value from 0 to 100 in a compact, circular visualization with optional icons and color themes. The color fill is displayed in a clockwise or counterclockwise direction. It informs users the status of a process or action, such as loading data or saving updates.

This component implements styling from [progress ring](https://v1.lightningdesignsystem.com/components/progress-ring/) in the Lightning Design System.

This example creates a progress ring in a clockwise direction with a value of 75, which fills three quarters of the ring, or 75%.

```html
<lightning:progressRing value="75" />
```

## Using Variants

Use variants to change the ring's styling to provide contextual feedback to users, such as whether an action is successful, active, at risk of failing, or unsuccessful.

By default, the progress ring fills in with green as the value increases, to indicate success.

```html
<lightning:progressRing value="80" />
```

To display an active step in blue, use the `active-step` variant. This variant indicates that the progress status is ongoing and not yet determined to be successful, at risk of failing, or unsuccessful.

```html
<lightning:progressRing value="80" variant="active-step" />
```

To indicate a problem with an action or process, use the `warning` variant. This variant displays the warning icon inside the ring and uses a yellow fill color.

```html
<lightning:progressRing value="80" variant="warning" />
```

To indicate an unsuccessful action or process, use the `expired` variant. This variant displays the error icon inside the ring and uses a red fill color.

```html
<lightning:progressRing value="80" variant="expired" />
```

To indicate a successful action or process, use the `base-autocomplete` variant. This variant is styled the same as the default `base` variant when the value is 0 to 99. When the value is 100, the success icon displays as a checkmark on a green background matching the fill color of the ring.

```html
<lightning:progressRing value="100" variant="base-autocomplete" />
```

## Accessibility

The `warning`, `expired`, and `base-autocomplete` variants provide icons and descriptive text for accessibility. The `active-step` variant currently does not have either, so it is not accessible. The `active-step` and `base` default variant appear the same except for color. Consider this accessibility limitation when using the `active-step` variant.



**Specifications**



