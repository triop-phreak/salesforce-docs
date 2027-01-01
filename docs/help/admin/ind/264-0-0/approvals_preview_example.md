---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b6dd71914a003c067ce721667628dd85f571de4627cbcc1519e0ec4ea08ad78
title: "Example: How Step Conditions Affect a Preview"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/approvals_preview_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.approvals_preview_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 902c16e9e417126395277e7068596c34937bbae07f1a37627eb60442a6a9410c
description: See how step entry conditions in your workflow determine the order and visibility of approval steps during preview.
products:
  - Revenue Cloud
release: "264"
---
# Example: How Step Conditions Affect a Preview

See how step entry conditions in your workflow determine the order and visibility of approval steps during preview.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Advanced Approvals is enabled</td></tr></tbody></table>

This example uses a flow of type Autolaunched Flow Approval Process (No Trigger) with these stages.

![An autolaunched flow that includes three approval stages.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/adv_approvals/approvals_preview_example_flow.png)

- Stage 0: Runs a background step to get the account record.
- Stage 1: Contains four approval steps across HR, Legal, and Finance chains.
- Decision element: Evaluates the account revenue after stage 1 completes.
- Stage 3: Contains one approval step that’s triggered when the account revenue is less than 1000.

## Scenario One: Account Revenue Is 1000 or Greater

If the account’s revenue meets or exceeds 1000, the flow ends after stage 1. The preview window shows the four steps in stage 1 across the HR, Legal, and Finance chains based on their entry condition and sequence order.

- HR 1: Starts when the stage starts and appears at level one of the HR chain.
- HR 2: Starts when HR 1 completes and appears at level two of the HR chain.
- Legal 1: Starts when HR 1 completes and appears at level two of the Legal chain.
- Finance 1: Starts when Legal 1 completes and appears at level three of the Finance chain.

![A preview of the approval workflow if the account revenue is 1000 or greater.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/adv_approvals/approvals_preview_concept.png)

HR 2 and Legal 1 are at the same level because they both depend on HR 1.

## Scenario Two: Account Revenue Is Less Than 1000

If the account’s revenue is less than 1000, the flow moves to stage 3. The preview window shows the same steps as Scenario One and another approval step belonging to stage 3.

![A preview of the approval workflow if the account revenue is less than 1000.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/adv_approvals/approvals_preview_example_2.png)