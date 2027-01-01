---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54f50a93a9aa5c53a1b11e22a860ff0ca2458bf4eaf286c632f2a5fc6161a3f8
title: Agentforce Grid Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agentforce_grid_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agentforce_grid_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 257f65ad760a6171f2a6ececdf7448c9959351be82ecc8ce396f872f6e60b2c4
description: Grid templates are reusable starting points that package a fully configured Grid, including columns, prompts, queries, and logic. By using templates, anyone in your org can get started without building from scratch.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Agentforce Grid Templates

Grid templates are reusable starting points that package a fully configured Grid, including columns, prompts, queries, and logic. By using templates, anyone in your org can get started without building from scratch.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

Building an effective Grid requires time and expertise: selecting the right column types, writing prompts, and defining queries. Without templates, that work stays with the original author. Templates turn a single well-configured Grid into an org-wide asset.

Templates also help new users get started faster. Instead of learning column types and SOQL upfront, users pick a template, add their records, and run workflows immediately.

Templates store column configuration only. They don't include row data, run history, or cell outputs. Authors can publish updates to an existing template without creating duplicates. Updates don't affect Grids previously created from the template.