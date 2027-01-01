---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e59b46e40ce195e7e539fea9ba856b3bb12746899b0306e84a652d66c7eabf9
title: Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_adaptive_ui_prereq.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_adaptive_ui_prereq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b218fe2e6b13a629aae3a5b51ddce7fb2c15a1441e71d6c7dc430ab08dd3094
description: Review the system requirements to enable the Adaptive UI.
products:
  - Consumer Goods
release: "264"
---
# Prerequisites

Review the system requirements to enable the Adaptive UI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

## Minimum Package and App Versions

Before beginning the activation process, make sure that these conditions are met:

- Consumer Goods Cloud minimum version managed package Winter '27
- Consumer Goods Cloud mobile app version Winter '27
- Modeler CLI plugin version. Run this command to install:
    
    ```
    sf plugins install @ind-rcg/modeler-sfdx-cli-plugin@latest
    ```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note Throughout the contracts, framework functions, and underlying codebase, you may encounter references to Lumina. Lumina is the internal code name for Adaptive UI.