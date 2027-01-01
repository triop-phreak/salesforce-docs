---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90f2cbd9dcf05ec72a9de01aa577c3748e39a30569dc0f9b20750e3fe37acd76
title: Multilocation Quotes Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_slm_multilocation_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_slm_multilocation_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1fa1d19dda8dafd526282678057d4248cfd1cbd781ff845e009ee03320b2a96b
description: The multilocation feature enables sales managers to create and manage a single parent quote that covers all recipient locations simultaneously. Bulk configurations and consistent pricing across service tiers drive efficiency while minimizing discrepancies between locations.
products:
  - Media
release: "264"
---
# Multilocation Quotes Workflow

The multilocation feature enables sales managers to create and manage a single parent quote that covers all recipient locations simultaneously. Bulk configurations and consistent pricing across service tiers drive efficiency while minimizing discrepancies between locations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

Sarah, an Enterprise Sales Manager at Gotham Media, is preparing a proposal for Dreamhouse Realty to streamline quoting across their diverse US properties. Dreamhouse Realty requires a solution that replaces inefficient, manual single-site quotes with a multilocation framework. This approach standardizes pricing and configuration for their streaming products while minimizing errors across all service tiers.

The workflow begins on the Opportunity page, where Sarah initiates the quote creation action through a dedicated button. To organize the quote further, Sarah groups specific locations together—such as clustering all luxury-tier properties—by using the group management feature. When Sarah adds a new location to a group, the system validates product availability at the location.

After establishing the groups, Sarah selects a specific location group and assigns content packages to them. The product catalog appears with a context-aware filter, showing only those products eligible for every location within the selected group to prevent fulfillment issues. Upon saving the configuration, the system automatically calculates the total volume by multiplying the product quantity by the number of locations in the group. Finally, when Sarah converts the quote into an order, the system generates individual order line items for each location within the group.