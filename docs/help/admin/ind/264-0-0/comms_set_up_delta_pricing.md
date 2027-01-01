---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a07da2207eac0ce75e57678a752d0ef01c887dea36d44e230a28770c03174096
title: Set Up Delta Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_up_delta_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_up_delta_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0daff4d57a5dd84c1e63a7a7a5256a6f610e2c0382ef78da5e2ccb31277b9a3
description: Improve large transaction performance by enabling Delta Pricing to recalculate only modified cart lines and their dependencies.
products:
  - Communications
release: "264"
---
# Set Up Delta Pricing

Improve large transaction performance by enabling Delta Pricing to recalculate only modified cart lines and their dependencies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Communications Cloud Advanced</td></tr></tbody></table>

Delta Pricing optimizes performance by recalculating modified quote, order, and cart lines and their dependent lines rather than the entire transaction. This process runs in the background and requires no changes to the runtime user interface. The system applies Delta Pricing automatically to transaction updates that lack validation errors and follow a successful previous pricing run. If the transaction fails to meet these criteria, the system performs a full repricing.

1. From Setup, in the **Quick Find** box, search for and then select **Revenue Settings**.
2. Turn on **Delta Pricing for Quotes and Orders**.