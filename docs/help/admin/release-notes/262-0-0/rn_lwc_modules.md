---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 583f33fd08b8218c05000bd5a4412b6688c4221631ef969d878974dc61b21858
title: New and Changed Modules for Lightning Web Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_lwc_modules.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_modules.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8317f9b163e33c73967f8d1613a92001d23ec199acd82881ac30fb7389611720
description: Do more with these new and changed modules for LWC.
products:
  - Cross Cloud
release: "262"
---
# New and Changed Modules for Lightning Web Components

Do more with these new and changed modules for LWC.

## New Modules

These modules are now available.

lightning/accApi

Manages the state of the native Agentforce side panel within Lightning Experience. For more information, see the [Agentforce Conversation Client API Developer Guide](https://developer.salesforce.com/docs/platform/accsdk/guide/).

lightning/commerceCartApi

Creates and deletes carts for buyers in a webstore.

lightning/commerceRepricingApi

Retrieves pricing and product details for Order Management repricing scenarios.

lightning/commerceRegisterGuestBuyerApi

Registers a guest buyer account against a webstore.

experience/blockBuilderApi

Enables a Salesforce CMS Extension Lightning Web Component to get an update components in Marketing Cloud Next content. Introduced in API version 66.0, this module has been added to the [Lightning Web Components Developer Guide](https://developer.salesforce.com/docs/platform/lwc/guide/reference-experience-block-builder-api.html).

## Changed Modules

These modules have changes.

lightning/analyticsWaveApi

This wire adapter is new.

- `getReplicatedFieldsWithAdvancedProps`—Retrieves a collection of fields belonging to a CRM Analytics replicated dataset, including advanced properties.

#### See Also

- [_Lightning Web Components Developer Guide_: LWC API Modules](https://developer.salesforce.com/docs/platform/lwc/guide/reference-api-modules.html)
- [_Lightning Web Components Developer Guide_: GraphQL API Wire Adapter](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-graphql-module.html)