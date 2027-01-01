---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b37a5aab0f0622ba0ad96d3e80ea9ed9045312b433d8f9c11fe524f281bb00dc
title: View the Risk Heat Map
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_risk_heat_map.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_risk_heat_map.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc0f9deccc8d31875112757cdf8855afd9054d3d69d091db7bca64c547658d7b
description: The risk heat map plots each risk on a likelihood-by-impact grid, giving leaders and compliance managers an at-a-glance view of where the most severe threats sit and which trends to watch.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# View the Risk Heat Map

The risk heat map plots each risk on a likelihood-by-impact grid, giving leaders and compliance managers an at-a-glance view of where the most severe threats sit and which trends to watch.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

The risk heat map plots every active risk on a likelihood-by-impact grid so your team can spot the most severe threats at a glance, see how risk is distributed across the business, and decide where to focus next.

## What the heat map shows

Each risk in your Risk Register appears as a marker on a two-dimensional grid:

- The vertical axis represents Likelihood, from low at the bottom to high at the top.
- The horizontal axis represents Impact, from low on the left to high on the right.
- Each cell is color-coded by severity, with cooler colors for lower-priority risks and warmer colors for the ones that need attention first.

The map plots each risk by its current inherent or residual score, so the picture reflects where risks actually sit today, not where they sat when they were first registered.

## What it helps your team do

- Spot priorities at a glance. Concentrations of markers in the high-impact, high-likelihood quadrant show where treatment work needs to land first.
- Track the effect of treatment. As controls get mapped and treatment plans complete, residual scores drop and risks move toward the lower-priority cells.
- Compare across categories or business units. Filtering the heat map by category, owner, or risk scope reveals which parts of the business carry the heaviest risk load.
- Communicate with leadership. The grid format is a familiar shape for executive briefings and board materials, so the same view your team uses to plan can go straight into a leadership meeting.

## Where it fits in the risk lifecycle

The heat map is a monitor-stage tool. After risks have been registered, scored, mapped to controls, and put under a treatment plan, the heat map gives you the rolled-up view of whether your overall risk posture is moving in the right direction. Drill into a marker to open the underlying risk record and follow up on any evaluation or treatment plan still in motion.