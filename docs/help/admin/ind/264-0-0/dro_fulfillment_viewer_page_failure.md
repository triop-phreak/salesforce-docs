---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9d0578ea2ebbcfdcfc9c434ba4ede06eec23abac54e081ba238139a1b5f55ad
title: Dynamic Revenue Orchestrator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_fulfillment_viewer_page_failure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_fulfillment_viewer_page_failure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12ac0020995025d2e1adf6bf2c43d543f76211656a5835b36280c9dd6311f7c8
description: If you set up Dynamic Revenue Orchestrator in Winter '27, understand these limitations and workaround, where applicable, to ensure a successful implementation.
products:
  - Revenue Cloud
release: "264"
---
# Dynamic Revenue Orchestrator

If you set up Dynamic Revenue Orchestrator in Winter '27, understand these limitations and workaround, where applicable, to ensure a successful implementation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Revenue Cloud</span></td></tr></tbody></table>

- Execution of Submit Sales Transaction action fails when Orchestration Group Key maps to a non-unique context definition field that returns more than the supported limit of 500 records. To fix this issue, update the context mapping for the Orchestration Group Key to point a unique field.