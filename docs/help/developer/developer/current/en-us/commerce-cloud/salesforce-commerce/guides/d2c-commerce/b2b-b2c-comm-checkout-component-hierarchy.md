---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1b9b2b7b8d7ebcc137e9afa5e14472801808306bb13aa7bffc0d811b45c0978
title: Checkout Component Hierarchy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/guides/d2c-commerce/b2b-b2c-comm-checkout-component-hierarchy.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-checkout-component-hierarchy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ce524056870b530d6eda9249cfd052ee1c8b22fbb18e00e7b24013b52a83755
products:
  - B2B Commerce
---
# Checkout Component Hierarchy

The checkout page for a B2B or B2C store created with an LWR template contains a recommended hierarchy of nested checkout components. These components rely on a checkout data provider that loads and saves all of the necessary data for checkout.

The checkout component hierarchy consists of three levels. At the top of the component hierarchy is a layout component. The layout component contains multiple section components, and it organizes the customer experience into a one-page workflow or an accordion workflow. The Layout: One Page component shows all sections at once, and the customer can complete them in any order. The Layout: Accordion layout expands one section at a time, and the customer must complete them in a specific order.

![Three Levels of Checkout Component Hierarchy](https://developer.salesforce.com/media/d2c-commerce/comm_custom_component_checkout_hierarchy.png)

Section components group related child components. For example, a Shipping section can contain a Shipping Address component and a Shipping Instructions component. You can add, remove, reorder, or rename section components as needed.

Child components show and accept the customer details that are required to complete checkout. These components apply the mixin `extend useCheckoutComponent(LightningElement)` and implement certain checkout methods, depending on the desired behavior, to be managed by the page, layout, and section components.

Some components on the Checkout Page, such as the Place Order Button component and Checkout Notification component, are placed directly on the page and aren’t part of this hierarchy.

## Default Checkout Components

When you create a new store in Experience Builder, we provide a preconfigured Checkout Page by default that follows this setup.

![Default checkout page with a one-page layout at the top level. On the second level is a shipping section component that contains a contact information component, a shipping address component, and a shipping instructions component. Next is a delivery option section that contains a shipping methods component. Last is a payment section component that contains a payment information component with a nested billing component.](https://developer.salesforce.com/media/d2c-commerce/comm_checkout_components_default.png)

You can add custom components anywhere in the workflow and expect the same or different behavior as the default components, depending on the implementation.
