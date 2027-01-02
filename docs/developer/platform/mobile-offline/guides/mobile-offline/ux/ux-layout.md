---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8bc29ca27b71cec907bf40a9f14413ee428bb532719e6e9fbe0404185b426080
title: Create Responsive Layouts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/ux/ux-layout.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/ux-layout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e62a17cb684cce8e64b0a43cb11a34fc20ead79e32226816f2d2ae1b69f9493
products:
  - Mobile App
---

# Create Responsive Layouts

For a responsive, mobile-first app, create layouts using the grid system.

Responsive design enables your app page or website to scale elegantly across screen sizes. It uses fluid grids and media queries to display the right layout for different screens. Responsive design improves app maintainability and reliability, while future proofing for different browsers and platforms.

**note:** To vary functionality across devices, or to create a mobile version of a large existing site, consider creating a separate mobile site or app. In these cases, creating something new may be easier that creating a responsive layout.

The first step in creating a responsive layout is to implement a fluid grid. The [SLDS grid utility](https://lightningdesignsystem.com/utilities/grid/) provides a mobile-first layout system with granular column control. To implement the grid system in a Lightning web component, use the `lightning-layout` and `lightning-layout-item` base components. When implementing fluid grids, the layout starts to break down at specific breakpoints. To resolve this layout issue, media queries determine how the layout should look at each breakpoint. These responsive breakpoints are built into `lightning-layout-item`, enabling you to define how each column adjusts to the screen size.

Let’s start with a one-column grid. Despite being simple visually, in this example there are three separate levels of containment. The `lightning-card` base component defines a container with rounded corners around the content. The `lightning-layout` base component creates a wrapper around the content using the `slds-grid` class. The `lightning-layout-item` component creates columns using the `slds-col` class.

```html
<!-- Page header here -->
<!-- Start page content -->
<lightning-card>
  <lightning-layout>
    <lightning-layout-item padding="around-small">
      <p>Main Content Goes Here</p>
    </lightning-layout-item>
  </lightning-layout>
</lightning-card>
<!-- End page content -->
```

![Mobile page showing a grid with one column](https://developer.salesforce.com/media/mobile-offline/mobile_responsive1.png)

To increase the number of columns, add another `lightning-layout-item` with some content.

```html
<lightning-card>
  <lightning-layout>
    <lightning-layout-item padding="around-small">
      <p>Main Content Goes Here</p>
    </lightning-layout-item>
    <lightning-layout-item padding="around-small">
      <p>Sidebar Content Goes Here</p>
    </lightning-layout-item>
  </lightning-layout>
</lightning-card>
```

![Mobile page showing a grid with two columns](https://developer.salesforce.com/media/mobile-offline/mobile_responsive2.png)

Let’s make some adjustments so that the content is more readable on mobile. To make each column full width, add `size="12"`. The 12-column grid is the most frequently used SLDS grid. On this grid, the `size` attribute for `lightning-layout-item` accepts a value from 1 to 12.

The multiple-rows attribute on `lightning-layout` adds a `slds-wrap` class to the container, which wraps your column to a new row.

```html
<lightning-card>
  <lightning-layout multiple-rows>
    <lightning-layout-item size="12" padding="around-small">
      <p>Main Content Goes here</p>
    </lightning-layout-item>
    <lightning-layout-item size="12" padding="around-small">
      <p>Sidebar Content Goes Here</p>
    </lightning-layout-item>
  </lightning-layout>
</lightning-card>
```

![Mobile page showing a grid with two columns in multiple rows](https://developer.salesforce.com/media/mobile-offline/mobile_responsive3.png)

When we view the page on a tablet or desktop, the sidebar column should align horizontally with the main content column. Specify the width of the main content such that it takes up 75% of the container width using `small-device-size="9"`.

Using _just markup,_ you can provide size details for both desktop/tablet and phone/small mobile. It’s ratio-based and enables the device to effectively pick the right layout based on its own screen size.

```html
<lightning-card>
  <lightning-layout multiple-rows>
    <lightning-layout-item
      size="12"
      small-device-size="9"
      padding="around-small"
    >
      <p>Main Content Goes Here</p>
    </lightning-layout-item>
    <lightning-layout-item
      size="12"
      small-device-size="3"
      padding="around-small"
    >
      <p>Sidebar Content Goes Here</p>
    </lightning-layout-item>
  </lightning-layout>
</lightning-card>
```

![Mobile page showing responsive content in desktop and mobile devices](https://developer.salesforce.com/media/mobile-offline/mobile_responsive4.png)

## Use Your Component on a Lightning Page

We walked through creating a Lightning web component with a responsive layout. What if you want to make your component available in Lightning Experience or the Salesforce mobile app? You can surface your Lightning web component via a Lightning page or custom tab.

Lightning pages in your org support desktop and mobile form factors by default. Therefore, it’s important that your components follow a responsive design so they work seamlessly across devices.

We recommend that you use the Lightning App Builder to build Lightning pages. In Lightning App Builder, you can select a template with the layout you want and drag your custom components onto the page. The template you choose controls how the page displays on a device. The structure of a Lightning page adapts for the device it’s viewed on. See [Lightning Pages](https://help.salesforce.com/articleView?id=lightning_page_overview.htm) in Salesforce Help.

If you don’t find a template you want, create a custom template using an Aura component. See [Create a Custom Lightning Page Template Component](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_config_for_app_builder_template_component.htm). Creating a custom template using a Lightning web component isn’t supported.

## Use Your Component on a Custom Tab

Alternatively, you can surface your Lightning web component via a custom tab instead of a Lightning page. If you use a custom tab, the tab content and layout can’t be edited or configured in Lightning App Builder. Also, custom tabs don’t automatically adapt for different devices and screen sizes. So make sure that your component follows responsive design guidelines before you make the custom tab available. See [Custom Tabs](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-custom-tab-intro.html).
