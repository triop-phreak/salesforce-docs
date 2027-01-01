---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4caafa5bb0c9c3d666f4af84f2bb406a825e479f9d8784aef4f54823386dbdf9
title: Functions for Life Sciences Custom Scripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_custom_scripts_functions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_functions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71a654276b46d0a120186c661bdc19dc738e7e975f8c8907a87f5c7f555502ee
description: Use functions to enhance the robustness and adaptability of your custom scripts in Life Sciences Cloud for Customer Engagement. These functions provide specific utilities, from error handling and namespace management to retrieving metadata about available fields.
products:
  - Life Sciences
release: "264"
---
# Functions for Life Sciences Custom Scripts

Use functions to enhance the robustness and adaptability of your custom scripts in Life Sciences Cloud for Customer Engagement. These functions provide specific utilities, from error handling and namespace management to retrieving metadata about available fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## enableAccessErrors()

Enables returning exceptions in the custom script.