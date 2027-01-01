---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 559bad2893b7eb4908c7dff414177f6bc86efedde07f6a13237efd92705be630
title: ARC Components for Provider Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_management_provider_cards_arc_enhancements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_management_provider_cards_arc_enhancements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fbf7bc4b46ded9403b8b59ac886aa357d8047c4522eda22310717b32f9025d38
description: Provider Cards help you get a head start on configuring cards by providing a provider-specific template and a builder where you can choose how you want to render the card interface at run-time.
products:
  - Life Sciences
release: "264"
---
# ARC Components for Provider Card

Provider Cards help you get a head start on configuring cards by providing a provider-specific template and a builder where you can choose how you want to render the card interface at run-time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Graph Components for Cards

Here’s a list of components in the ARC graph that support the provider card.

- Provider Card Template: A predefined, customizable graph with 10 nodes that capture information related to records of the following objects:
    - Account
    - Healthcare Provider
    - Contact Point Address
    - Business License
    - Contact Point Best Contact Time
    - Provider Account Territory Information
    - Healthcare Provider Specialty
- Card View graph type: A card-specific graph type that displays the Switch to Card button, through which you can access the card builder.
- Record Retrieval Limit: Helps you select the maximum number of records to fetch for a node.
- Switch to Card and Switch to Graph buttons: To help you easily toggle between the graph and the card builder.

## Card Builder

Provider Cards supports a card builder that consists of sections, elements, and items. Each section is made up of elements, while each element is made up of individual items.

Here's a breakdown of the provider card's interface.

- Sections store information about an object’s related records, such as information about the provider's specialties, ratings, preferred address, best time to contact the provider, etc.
- Elements help you configure the display of record details specific to a section. Choose how you want to show each element type by using pill groups or repeaters. You can add multiple elements within a section.
- Items represent fields, separators, and display texts. In pill groups, you can represent fields and add a label for the field by using display texts. In repeaters, you add multiple fields that are linked by separators.
- A pill group contains an assortment of pills from multiple data sources (node objects). Each pill can display a text or show information about a field.
- A repeater displays multiple records belonging to the same data source (node object) in a series. Within a repeater, you can further display your data by using a pill or a text block.

#### See Also

- [Create a Custom ARC Relationship Graph](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_create_custom_arc_graph.htm&type=5&language=en_US)