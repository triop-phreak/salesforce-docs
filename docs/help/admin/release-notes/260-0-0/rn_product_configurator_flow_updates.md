---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa60df6793e5f1fc2a09618415ebdd1dc5fe2c1256293576fd564a61590e4a62
title: Updates in Default Product Configurator Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_product_configurator_flow_updates.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_product_configurator_flow_updates.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b5c8c6adb5e3734cc79d84f058151b4b153333b1fceaa4ee6d3ad71c3690f73
description: The Default Product Configurator flow has new attributes. If you’ve cloned the Default Product Configurator flow before Spring ’26, manually map the new attributes in your customized flow, or clone the default flow and apply your customizations again.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Updates in Default Product Configurator Flow

The Default Product Configurator flow has new attributes. If you’ve cloned the Default Product Configurator flow before Spring ’26, manually map the new attributes in your customized flow, or clone the default flow and apply your customizations again.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Growth or the Revenue Cloud Advanced license.

**Why:** Update your Configurator flow with the latest attributes so that new features work as expected and you get a seamless configuration experience.

The ID of the transaction context for which the Configurator is launched

Use the new Transaction Context ID attribute of the Input type on the Product Configurator Data Manager flow component.

A boolean value that indicates whether to display the product attributes within the option card

Use the new Display Option Card Attributes attribute of the Input type on the Product Configurator Option Groups flow component.

The number of product attributes to be displayed within the option card

Use the new Option Card Attributes Limit attribute of the Input type on the Product Configurator Option Groups flow component.

A boolean value that indicates whether to display the Clone option within the product option card

Use the new Display Clone Option attribute of the Input type on the Product Configurator Option Groups flow component.

A collection of Apex ProductConfig\_\_Promotions records that contain the promotions eligible for the product

Use the new Eligible Promotions attribute. It's of Input type on the Product Configurator Summary flow component and of Output type on the Product Configurator Data Manager flow component.

A boolean value that indicates whether the messages component is fixed in position when scrolling

Use the new Messages in Fixed Position attribute. It's of both Input and Output types on the Product Configurator Data Manager flow component, and of Input type on the Product Configurator Messages, Product Configurator Transaction Header, and Product Configurator Summary flow components.

A collection of Apex ProductConfig\_\_Message records that contain alerts, warnings, and errors encountered by the component

Use the new Messages attribute of the Input type on the Product Configurator Transaction Header and Product Configurator Summary flow components.

A boolean value that indicates whether the section displaying price totals in the Summary component is shown at run time

Use the new Price Total Summary Section Visibility attribute. It's of Input type on the Product Configurator Summary flow component and of Output type on the Product Configurator Data Manager flow component.

#### See Also

- [_Salesforce Help_: Clone and Customize the Default Product Configurator Flow](https://help.salesforce.com/s/articleView?id=ind.product_configurator_clone_the_default_product_configurator_flow.htm&language=en_US)