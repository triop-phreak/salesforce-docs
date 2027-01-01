---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af668b4c6e4604af577c0d6329abf89f96b0c8e4164a6c942097c42d4e53d6fe
title: New and Changed Invocable Actions in Energy & Utilities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_energy_new_changed_invocable_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_energy_new_changed_invocable_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acf4bb907981486e9395b31c79572db41fc6345c209037626fc5d57709667f2d
description: Use the new and updated invocable actions in Energy & Utilities.
products:
  - Cross Cloud
release: "264"
---
# New and Changed Invocable Actions in Energy & Utilities

Use the new and updated invocable actions in Energy & Utilities.

Get tariff configurations including details, attributes, and related metadata for tariff comparison based on catalog code, category code, and service type

Use the new getTariffConfigurations action.

Get fully priced offerings and product hierarchy configurations inside a comparison flow

Use the new getFullyPricedProducts action.

Calculate the price asynchronously for each recipient in a bundle quote line item linked to a quote recipient group for handling quotes at scale

Use the new calculateRecipientPrices action.

Create energy service agreements and agreement items, along with related master data records such as service points and locations, asynchronously for an accepted quote

Use the new createEnergyAgreementFromQuote action.

Get a real-time pricing breakdown from an external pricing service for a specific quote line item and its recipients

Use the new getExternalPrices action.

Get a list of products and pricing details from the Energy and Utilities product

Use the new getEnergyProducts action.

Create a tariff comparison customer as a person account or a business account and contact

Use the new createCustomerAccount action.

Resolve a known customer's person account or business account details for tariff comparison enrollment

Use the new resolveKnownCustomerAccount action.

#### See Also

- [Developer Guide: _Invocable Actions_](https://developer.salesforce.com/docs/atlas.en-us.eu_developer_guide.meta/eu_developer_guide/resources_actions_invocable.htm)