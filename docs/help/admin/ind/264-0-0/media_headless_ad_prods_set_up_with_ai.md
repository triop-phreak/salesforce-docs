---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef8fab5d60c4ea521666f5574203dc34f204a3259b75e69616870bf921a080a3
title: Set Up Ad Product Catalog with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_headless_ad_prods_set_up_with_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_headless_ad_prods_set_up_with_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f728cc5b26596a347e73b4b9495da2a1256418f33f4ac8d36f7789050990975
description: Configure sellable ad products headlessly across your Media Cloud verticals by using an AI coding agent. The agent runs a bounded workflow to audit org state, remediate data foundations, commit product records, and verify discovery.
products:
  - Media
release: "264"
---
# Set Up Ad Product Catalog with AI Tools

Configure sellable ad products headlessly across your Media Cloud verticals by using an AI coding agent. The agent runs a bounded workflow to audit org state, remediate data foundations, commit product records, and verify discovery.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Before you begin, confirm that Claude or Agentforce Vibes and Salesforce CLI are installed. Then, verify that the agent is connected to your org as an authenticated admin. See [Requirements for Request for Proposal Management](https://help.salesforce.com/s/articleView?id=ind.media_headless_rfp_mgmt_requirements.htm&release=264.0.0&type=5 "Before setting up and using the feature, provision your Media Cloud org with the required features and permissions. Next, turn on the Headless 360 Model Context Protocol (MCP) Server. Then, connect Claude Code or Agentforce Vibes with the Salesforce Development plugin and Salesforce CLI.").

1. Establish product intent and configuration requirements:
    1. Select one media type (Digital, Linear TV, or Radio).
    2. Select a simple, bundle, or multi-product architecture.
    3. Define classification, catalog, category, and targeting scope.
    4. Specify naming patterns, attribute defaults, and ad-space binding rules.
2. Review and approve the agent's resolved-intent summary before it writes any changes.
3. Audit and remediate your org's data foundation:
    1. Review the agent's read-only sweep of upstream connections gating your vertical.
    2. Individually approve each proposed foundation fix.
        
        The agent doesn't create a product, junction, or bundle records in this step.
    3. Confirm that the agent's follow-up sweep reports zero remaining blockers.
4. Approve each dry-run and commit sub-step:
    1. Verify the base product record. If the record doesn't exist, create it.
    2. Verify the selling model option and price book entry for the product. If either record is missing, create it.
    3. Define inventory eligibility and creative size junctions.
    4. Assign catalog and category placements.
    5. Apply targeting specifications (if in scope).
    6. In your Salesforce org UI, from Setup, in the Quick Find box, enter Salesforce Pricing Setup, and then select **Salesforce Pricing Setup**. Click **Sync Pricing Data**.
5. Verify product discovery in Media Cloud:
    1. Open a media plan and click **Add Placements**.
    2. Confirm that the product resolves correctly through the hierarchy (**Media Type** > **Network** > **Station** > **DMA**).