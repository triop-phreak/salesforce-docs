---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4b4e34cbb4a3a07a7f1702c182814e57e65f54a00437fb11349adc442baaa91
title: Supply Chain Resiliency (Pilot)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_supply_chain_resiliency.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_supply_chain_resiliency.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03cb5993321566d72df2b556ef702b02f5ed402d0666d7115376ed2fc29c584c
description: Model your suppliers, assess supply chain risk, and connect both to the programs and contracts they support.
products:
  - Public Sector
release: "264"
---
# Supply Chain Resiliency (Pilot)

Model your suppliers, assess supply chain risk, and connect both to the programs and contracts they support.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note

Supply Chain Resiliency for Public Sector is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Public sector agencies depend on complex networks of suppliers, sub-tier vendors, and manufacturing sites to deliver mission-critical programs. Use Supply Chain Resiliency to visualize multi-tier supplier networks, evaluate operational risks, and associate them with specific contracts and program goals.

The capability is organized into two areas:

Supplier Management

Models your supplier base: who your suppliers are, how they relate to each other, the products they provide, and where those products are made.

Supply Chain Risk

Builds on that base to score suppliers, record risks, and track the impact of those risks on your programs.

## Supply Chain Resiliency Data Model

Supply Chain Resiliency ships as a data model. Your implementation team builds the user experience for your agency, tailoring dashboards, workflows, and automation to how your program managers and contracting officers work.

The data model also supports integration with authoritative government and commercial data sources, such as commercial risk intelligence platforms, so you can enrich your supplier records with externally sourced data.

Create a Supplier and Map Its Relationships

Start by creating a supplier record for each company or organization that supplies products or components to your programs. Then create account account relation records to capture how suppliers connect to each other: corporate ownership (parent, subsidiary), supply relationships (distributor, OEM, reseller), joint ventures, and mergers. That lets you trace dependencies from your direct suppliers down to their sub-tier suppliers.

Define Products and Product Structure

Create supplier product records for the products or components each supplier provides. Use supplier product relation records to link a parent product to its child components and form a bill of materials, including the quantity of each component per assembly.

Record Manufacturing Locations

Create associated location records for each manufacturing or operating location, including certifications, clearances, and capabilities. To link an associated location to a supplier, associate both the associated location and the supplier to the same account record. A supplier can have multiple locations. Then use supplier product location records to connect each product to the location where it’s produced and record the share of production that location handles.

Score Suppliers and Track Risk Impact

After the supplier network is in place, create supplier risk score records to store a normalized score for one risk category (and optional subcategory) on a supplier. A supplier can have many scores. Create risk records for specific vulnerabilities, and use risk evaluation records to capture how each risk was analyzed or scored. Relate each risk to the supplier, supplier product, or associated location it exposes. Use risk impacted records to track the effect of that risk—currently, on a sales contract line.

- **[Supply Chain Resiliency Prerequisites](https://help.salesforce.com/s/articleView?id=ind.psc_supply_chain_prerequisites.htm&release=264.0.0&type=5)**  
    Before you set up supply chain resiliency, complete the prerequisites.