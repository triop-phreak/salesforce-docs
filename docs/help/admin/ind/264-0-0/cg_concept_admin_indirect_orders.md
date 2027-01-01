---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 271d0633f270d661600104cf6fe9a8a81a2bfc7834aa78db6e44675593e1d178
title: Indirect Orders (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_indirect_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_indirect_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e8985b3021d89dd84aca246d6c7bf034cc8d14e15e4890cdc996f4b1084d67e
description: Indirect orders is a mechanism where a sales representative takes an order from the store and the order is fulfilled by the manufacturer’s wholesaler or a distributor.
products:
  - Consumer Goods
release: "264"
---
# Indirect Orders (Enhanced Model)

Indirect orders is a mechanism where a sales representative takes an order from the store and the order is fulfilled by the manufacturer’s wholesaler or a distributor.

### Required Editions

At the time of order taking, the sales representative selects an order template that designates the wholesaler as the fulfillment party. This setup is defined within the order template.

In the order header, the default wholesaler associated with the account is automatically populated. If necessary, the sales representative can override and choose a different wholesaler to fulfill the order.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

## Configuration and Setup

To enable indirect orders, the following configurations are required:

- Customer Extension (Order Role): In the Customer Extension settings, the **Order Role** must be enabled and set to **Indirect**. This setting defines that the customer's product requirements will be fulfilled by a wholesaler defined under the wholesaler relationship.
- Order Templates: When configuring an Order Template for indirect orders, administrators should select the option to specify a wholesaler. This ensures the necessary wholesaler fields are available during order creation.
- Wholesaler Relationship: A valid wholesaler relationship (part of the customer relationships) must be defined in the account to facilitate these orders.