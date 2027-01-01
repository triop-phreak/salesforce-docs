---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69f03d35ba5b2ee589a7d3a52a8b436aa3a5cdbb1987d04efc8dab36a49afae0
title: Improve Usability with a More Flexible and Intuitive Configurator Interface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_product_configurator_flexible_configurator_interface.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_product_configurator_flexible_configurator_interface.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 488e1725eee3f86cd8246a04411675b0c81385bd9853a7a996d0ef849573e21a
description: Sales reps can gain better control of their product configurations with a more streamlined Configurator interface. Make informed decisions faster by viewing, comparing, and editing product attributes and context fields directly on the component option cards. Easily add multiple instances of a dynamic product or clone product instances with their current configurations. These enhancements, providing flexibility and a more consolidated view, help sales reps complete bundle configurations faster with fewer clicks and less scrolling.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Improve Usability with a More Flexible and Intuitive Configurator Interface

Sales reps can gain better control of their product configurations with a more streamlined Configurator interface. Make informed decisions faster by viewing, comparing, and editing product attributes and context fields directly on the component option cards. Easily add multiple instances of a dynamic product or clone product instances with their current configurations. These enhancements, providing flexibility and a more consolidated view, help sales reps complete bundle configurations faster with fewer clicks and less scrolling.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Growth or the Revenue Cloud Advanced license.

**Why:** Additionally, in the Configurator interface, you can now:

- Review errors and warnings in a persistent error component that remains visible as you scroll.
- See more information at a glance with a denser compact layout that reduces whitespace. For consistency, the new layout prioritizes fixed positioning for these key fields: Product Name, Quantity, Product Selling Model, and Net Price. Any custom fields added will be visible upon expanding the option card.

![Message Component and Compact Layout](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/revenue/configurator/prod_config_flexible_ui.png)

**How:** For accounts using a custom Configurator flow, admins are required to manually assign values for:

- The Messages and Messages in Fixed Position variables to enable and fix the message component in position.
- The Display Option Card Attributes and Option Card Attributes Limit variables to control the display of attributes on the product option cards.
- The Price Total Summary Section Visibility variable to determine whether to show the price totals section in the Summary component.
- The Display Clone Option variable show the Clone option within the individual option cards of dynamically added products.

#### See Also

- [Updates in Default Product Configurator Flow](https://help.salesforce.com/s/articleView?id=release-notes.rn_product_configurator_flow_updates.htm&release=260&type=5 "The Default Product Configurator flow has new attributes. If you’ve cloned the Default Product Configurator flow before Spring ’26, manually map the new attributes in your customized flow, or clone the default flow and apply your customizations again.")
- [_Salesforce Help_: Configure Bundled Products](https://help.salesforce.com/s/articleView?id=ind.product_configurator_configure_bundled_products.htm&language=en_US)