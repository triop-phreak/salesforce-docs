---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4117a0097d1e53ed71e8772bdf81c311751672d05e86afb7ca66c75494920d33
title: Considerations for Syncing Quotes and Opportunities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_considerations_syncing_quotes_and_opportunities_in_revenue_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_considerations_syncing_quotes_and_opportunities_in_revenue_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c31903e8a2e601a4be1db143d0ab2e8c1b3ce3cba02fc38412d23833bb0efd0e
description: Get to know the data differences between quotes and opportunities before you sync quote line items to an opportunity. These differences determine how the quote to opportunity sync handles bundle products, attributes, and term-defined items. Review these behaviors to ensure data consistency between your quotes and related opportunities.
products:
  - Revenue Cloud
release: "264"
---
# Considerations for Syncing Quotes and Opportunities

Get to know the data differences between quotes and opportunities before you sync quote line items to an opportunity. These differences determine how the quote to opportunity sync handles bundle products, attributes, and term-defined items. Review these behaviors to ensure data consistency between your quotes and related opportunities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

Starting the sync process makes sure that any changes you make to quote line items automatically update the associated opportunity.

Syncing occurs only from quote line item to opportunity product. You can't update the opportunity products while the sync is in process.

If the out-of-the-box sync process is running, you can’t use a custom automation to update quote line item fields to opportunity product fields as the fields lock.

## Product and Attribute Mapping

- Opportunities don’t support bundle structures, so the system adds all products within a bundle as separate, individual products in the opportunity.
- Products appear as separate quote line items rather than a bundle when you create a subsequent quote from an opportunity.
- The system doesn’t copy the selected quote line item’s attributes to the opportunity because opportunities don’t support product attributes. If needed, you can manually select attribute values when creating another quote from that opportunity.

## Field Visibility and Term-Defined Products

- Opportunity line items don’t include term-definition fields, such as period boundaries.
- The system transfers only one-time products and excludes term-defined products when you create a quote from an opportunity.

## Manage the Sync Process

- Use the **Start Sync** quick action on the quote page to begin the process.
- Use the **Stop Sync** quick action on the quote page to terminate the automatic update process.