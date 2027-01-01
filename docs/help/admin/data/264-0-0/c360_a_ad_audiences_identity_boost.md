---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d3fc6f59c828e99fb6170bff3f766b5913c37f38ff205b6fa29f286afdc8250
title: Identity Boost for Ad Audiences Partners
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ad_audiences_identity_boost.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ad_audiences_identity_boost.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e5b66cf048c166251ec7bccdca94c588dd2095829a643b44044053848a1ce2f
description: Expand the addressable audience for your ad campaigns by enriching your first-party data with contact points from a certified identity provider. Identity Boost fills the coverage gaps in your first-party data so that you can reach more of your audiences in Ad Audiences partner activations.
products:
  - Data 360
release: "264"
---
# Identity Boost for Ad Audiences Partners

Expand the addressable audience for your ad campaigns by enriching your first-party data with contact points from a certified identity provider. Identity Boost fills the coverage gaps in your first-party data so that you can reach more of your audiences in Ad Audiences partner activations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Creating AppExchange clean room packages: <strong>Developer</strong> Edition (packaging org only)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Installing packages, creating collaborations, and accepting invitations: <strong>Enterprise</strong> Edition (home org)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with add-on license: <strong>Ad Audiences</strong></td></tr></tbody></table>

When you activate a segment to an Ad Audiences partner platform, your match rate depends on how complete the contact points in your first-party data are. Missing or outdated contact points, such as email addresses and phone numbers, shrink the list of audiences that the Ad Audiences partner can match and target on their platform. Identity Boost closes those gaps directly in Data 360. A certified identity provider enriches your first-party data with contact points from their identity graph, and the enriched data returns to your Data 360 org, ready to activate. You gain a larger, more accurate audience list without manual data append processes or third-party data purchases.

In Identity Boost, identity means the contact points that refer to one person, such as email addresses and phone numbers. This use of identity is separate from authenticating a user at login and controlling what that user can access.

## Identity Boost Collaboration

Identity Boost uses a Data 360 Clean Rooms collaboration between these two parties.

- **Consumer**: The advertiser who wants to enrich their first-party data and activate it to Ad Audiences partner platforms.
- **Identity provider**: A certified partner who enriches the consumer's data with contact points from their identity graph.

The consumer starts a clean room identity boost collaboration and maps their metadata to the metadata that the identity provider requires. After the clean room is active, the identity provider enriches the consumer's data and returns it to the consumer's Data 360 org as enriched data model objects (DMOs). When the consumer activates segments that use an enriched DMO to Ad Audiences partner platforms, they can activate raw data or enriched data.

To activate the data they enriched, the clean room collaboration with the identity provider must be in an active state. Because the data refreshes automatically while the clean room collaboration stays active, you can activate it on an ongoing basis.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note You can activate enriched data only to Ad Audiences partner destinations. Data 360 makes the enriched contact points available for activation to these partners through the Ad Audiences add-on license. You can't browse or export the enriched contact points directly.

## Identity Boost Set Up

To set up and manage Identity Boost, go to the Data 360 Clean Rooms section.

#### See Also

- [_Salesforce Help_: Identity Boost](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_identity_boost.htm&release=264.0.0&type=5 "Use identity boost to collaborate with identity providers in a clean room and enrich your first-party data with missing contact points. Use the enriched data in your activations to improve match rates.")
- [_Salesforce Help_: Segment Activations to Ad Audiences Partner Platforms](https://help.salesforce.com/s/articleView?id=data.c360_a_ad_audiences_segment_activations.htm&release=264.0.0&type=5 "Activate audience segments to Ad Audiences partner platforms for targeting advertising campaigns to known customers.")
- [_Salesforce Help_: Create an External Platform Activation Target](https://help.salesforce.com/s/articleView?id=data.c360_a_create_external_activation_platform_activation_target.htm&release=264.0.0&type=5 "To publish segments to your external advertising platforms like Amazon Ads, create an external platform activation target in Data 360. An external platform can have multiple activation targets, but you can attach only one activation target to an external platform account.")