---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4515eccd4ed42f734a07e3a8da03c9728ef125adb32d09e3c5dbfe2f6b44f1a6
title: Usage Products and Rate Cards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_acc_usage_products_rate_cards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_acc_usage_products_rate_cards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13d71052ae004f5c0a048dbdbb2ab042f7b9e0c1c563c5644098520bc5019216
description: Start from sample usage products of type anchor, units of measure, grants, and a base rate card instead of creating the usage setup yourself.
products:
  - Revenue Cloud
release: "264"
---
# Usage Products and Rate Cards

Start from sample usage products of type anchor, units of measure, grants, and a base rate card instead of creating the usage setup yourself.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

Usage Products and Rate Cards is an optional data bundle in Revenue Design Foundations. It loads a sample usage-based product of type Anchor, QuantumBit Cloud Database, with the catalog, units of measure, usage resources, policies, grants, selling model, and rate card that the product needs.

Most usage records are created in Draft status. Before creating a quote or rate usage products, review and activate the records that you want to use. The Standard Price Book already exists in the org, so the bundle doesn't create the price book but adds a price book entry.

Clone the product setup for your own usage products, or change the rates, grants, and policies on the sample records.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Install and evaluate the sample data in a sandbox. Don't install this bundle in the same org as the Subscription Selling Solution until the known install conflict is resolved.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

An admin installs the bundle, activates the draft usage records, and quotes QuantumBit Cloud Database with its quarterly selling model. The quote uses the DB Base Rate Card rates for computation time and database storage.

- **[Usage Product and Rate Card Records](https://help.salesforce.com/s/articleView?id=ind.rev_acc_usage_rate_card_records.htm&release=264.0.0&type=5)**  
    Review the sample catalog, product, usage resources, grants, and rate card loaded by the bundle.
- **[Activate Sample Usage Records](https://help.salesforce.com/s/articleView?id=ind.rev_acc_activate_usage_records.htm&release=264.0.0&type=5)**  
    Activate the draft sample usage records before you quote or rate QuantumBit Cloud Database.