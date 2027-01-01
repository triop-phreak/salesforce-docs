---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8ef38e235ae93d380f956a89d852087a47ca4013f895da7501e6f51e4b5b2e0
title: Updates in Default Product Configurator Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_product_configurator_flow_updates.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_product_configurator_flow_updates.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acfe6fafe372bde1fff108f03d1730986d33958d4849304e2b1f8c918ff535f8
description: The Default Product Configurator flow has new attributes. If you cloned the Default Product Configurator flow before Summer ’26, manually map the new attributes in your customized flow, or clone the default flow and apply your customizations again.
products:
  - Cross Cloud
release: "262"
---
# Updates in Default Product Configurator Flow

The Default Product Configurator flow has new attributes. If you cloned the Default Product Configurator flow before Summer ’26, manually map the new attributes in your customized flow, or clone the default flow and apply your customizations again.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Growth or the Revenue Cloud Advanced license.

**Why:** Update your Configurator flow with the latest attributes so that new features work as expected and you get a seamless configuration experience.

A boolean value that indicates whether Amendment, Renewal, and Cancellation (ARC) validation runs during product configuration

Use the new ARC Validation Enabled attribute of the Input type on the Product Configurator Data Manager flow component.

#### See Also

- [_Salesforce Help_: Clone and Customize the Default Product Configurator Flow](https://help.salesforce.com/s/articleView?id=ind.product_configurator_clone_the_default_product_configurator_flow.htm&language=en_US)