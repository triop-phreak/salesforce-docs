---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e87a2d245b8caeef2a97e772c21411a340bbfdc66483bfc23b52578304e7b7b
title: Configure Automation Failure Handling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_fallout_administration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_fallout_administration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3282f6e0554d6872d882e9880f5caa53f58cd72a5825197d522d0d5dffa45de9
description: Define how Dynamic Revenue Orchestrator (DRO) handles an auto task or callout failure with fallout rules and fulfillment step retries.
products:
  - Revenue Cloud
release: "264"
---
# Configure Automation Failure Handling

Define how Dynamic Revenue Orchestrator (DRO) handles an auto task or callout failure with fallout rules and fulfillment step retries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Determine what DRO does when automated steps fail. For example, set up a rule so that a callout responds to error code 402 by retrying up to three times. Then if the callout still fails, it gets assigned to a specific queue for resolution.