---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21d8971ed0d11292bc7541217183c2cecb887831ed56ae93823798891ed1c79d
title: Anchor Product with Quantity Commitments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_anchor_with_quantity_commit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_anchor_with_quantity_commit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 960244056ff4f1e25763d0b8747e126efbfc0c33f9ec0e59e4bb5aeb31117273
description: In a quantity commitment, the customer agrees to consume a specific number of units for a specific resource, for example, 100 GB of storage or 10,000 API calls.
products:
  - Revenue Cloud
release: "264"
---
# Anchor Product with Quantity Commitments

In a quantity commitment, the customer agrees to consume a specific number of units for a specific resource, for example, 100 GB of storage or 10,000 API calls.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

Customer purchases a commitment product that grants a fixed bucket of units at a lower price per unit.

If the customer consumes more than the committed quantity, the excess usage is charged as overage. For example, if a customer uses 110 GB when they commit to 100 GB. Depending on the configuration, the overage is billed at the standard anchor rate or a special commitment rate.

The commitment acts as a bucket. To make sure that usage draws from the committed bucket first, associate the anchor product that tracks the actual usage with this commitment.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

Anchor Product—QuantumBit Database

Standard Rate—$1.00 per compute API call

Commitment Offer—if the customer agrees to the Monthly Compute Saver commitment, where they’re committing to 100 compute API calls per month, they get a $50 flat fee. The commitment rate gives them a discount of $0.50 per call.

If the customer uses calls beyond the committed quantity, the original rate of $1 per call applies. For example, if the customer uses 120 calls, they pay $70. For the first 100 calls, they pay $50 and $20 for the 20 overage calls at the standard$1.00 rate.