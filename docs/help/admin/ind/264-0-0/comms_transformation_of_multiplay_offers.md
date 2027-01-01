---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97091923e5cdd49462e30f904c4b4bad7f81fa57bec3843b9bf97de304790e29
title: Transformation of Multiplay Offers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_transformation_of_multiplay_offers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_transformation_of_multiplay_offers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60b5276b37aa035bbaf47c2f98c3360467def8270608fc278c7a8a40f171a0e5
description: Communications Service Providers always need to find ways to attract new customers and retain their existing customers. One of these methods is to introduce new offers for the same services and products with more attractive prices and marketing. An existing customer who wishes to benefit from new offers and prices has the choice of migrating their plan to new offers. This involves moving from one product bundle to another, for example, migrating a mobile plan to a better mobile plan.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Transformation of Multiplay Offers

Communications Service Providers always need to find ways to attract new customers and retain their existing customers. One of these methods is to introduce new offers for the same services and products with more attractive prices and marketing. An existing customer who wishes to benefit from new offers and prices has the choice of migrating their plan to new offers. This involves moving from one product bundle to another, for example, migrating a mobile plan to a better mobile plan.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note This feature only displays qualified products as replaceable offers. The system filters out ineligible items to ensure you select only valid, pre-qualified alternatives.

Transforming a multiplay offer usually involves reducing the price or improving the service.

A common scenario is upgrading a mobile offer with a better data plan. Initially, the plan may not be shareable, but you want to change to a family plan with unlimited talk and text, and data plan options, such as 3 GB, but shared among the members of the plan.  The SIM may be shared with up to 10 mobile numbers, plus roaming and HD streaming. A constraint with a limited plan may be that you need to pay a higher price when upgrading to 5 GB or 10 GB. With Change of Plan, you can transform the old mobile plan to the new family plan, with the same or better services and more data.

**Replace, Upgrade, or Downgrade Offers**

![Replace, Upgrade, or Downgrade Offers](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_cop_overview.png)

## Merging Multiple Existing Offers into a Single New Offer

As a service provider, you can merge individual offers that belong to different product families into a new single multi-play bundle.

For example, a customer already subscribes to individual plans for Internet, VoIP, and TV service. You can merge individual internet and VoIP plans into a Triple Play Bundle that includes Internet, VoIP, and TV by adding a TV plan, and you can also upgrade the plan to include more data.

At this point, the customer is eligible to migrate the existing top-level Internet Bundle to the Internet Bundle in a MultiPlay Offers, such as such as Triple Play. The triple play root-level offer contains Internet, VoIP, and TV bundled as immediate children.

When migrating plans from a source to target, the transform function compares the two product/service structures to find a match. When a match is found, the transform function uses an action/sub action combination. The action may be set as Disconnect for the old product, and the sub action is Replace with the new product or service. For example, the 2 GB service may be a permanent disconnect, and the 3 GB service may be a permanent Add. This represents a soft disconnect to Order Management so you do not actually lose your associated device. So, Change of Plan allows you to move from one product bundle to another, which gives you more flexibility in terms of features, as opposed to one feature, such as a Internet service, that would only require a MACD order.

As another example, a customer already has two individual mobile plans that are not sharable. The customer is eligible to migrate an existing individual mobile bundle to a top-level mobile family bundle.

As a service provider, you can merge individual offers that belong to the same family into a new single sharable service bundle, for example, you can merge individual mobile plans into new sharable mobile plan. This could also involve merging several disjointed services, such as Internet, TV, mobile, that may have been purchased at different times, into one service bundle, such as Triple Play. The old customer assets are marked as inactive and disconnected, and the new assets become active.

Another example of merging disjointed offers may be that you want to disconnect your TV, but the service provider offers you triple play or a promotion and add VoIP, faster internet, but for $100/mo. The old, lower-performing package was $60/month.

The old internet gets disconnected and mapped to the new internet. Triple Play, Internet 100MB now becomes an active asset and increases from  $180 per month to $250 per month. New channels are added for TV. VoIP can be added, but may not be needed.

You can also go back and split the Triple Play into only what you need: Internet and TV (based on price), but not VoIP, which gets disconnected. There could be a Double-Play offer with TV Plus, for an additional $5 per month, and Internet for $100 per month.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note There are two conditions for a Merge Plan to get the correct parent or target offers:

- The first-level parent of both the child products must match.
- The child products must not be virtual items in the Target Bundle.

Transform Multiplay Offers feature is currently supported in both the hybrid cart and the enhanced CPQ cart.

## Splitting a Single Existing Offer into Multiple New Offers

Change of Plan enables you to split a single multi-play bundle into individual offers that belong to different product families.

For example, a customer has already subscribed to a Triple Play Bundle with Internet, VoIP and TV service. The customer is eligible to migrate the existing top-level Triple Play Bundle to a standalone Internet Bundle, VoIP and TV Bundle. The triple play root-level offer contains Internet, VoIP and TV bundled as immediate children. The customer wants to split the single multi-play bundle into Individual Offers that belong to different product families. To accomplish this, you can split the Triple Play Bundle (Internet, VoIP, TV) into new Individual Internet, VoIP and TV plans, or you can split the bundle into new Individual Internet and VoIP plans, and disconnect the existing VoIP plan.

After splitting the bundle, the subscriber may want to merge and upgrade the two remaining services into a double-play offer that has higher internet speeds or more channels, but at the same price or a slightly higher price.

You can also split a single, sharable service bundle into Individual Offers that belong to the same family, for example, you can split an individual Mobile line from a shared service into separate new individual Mobile plan.

If you want to disconnect all the components of an offer, go to Industries Cart and use the 'Delete' Option against that line item.