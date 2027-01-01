---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45fb31917100f7fe5337d92f8a956c4629ac435a5752bf384268bc622d774671
title: Scenario Planning Card Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_concept_configure_scenario_planning_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_concept_configure_scenario_planning_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a175eb601698353c7088056a6fce9eed87eb57f21ad6779d8d3ac4f30502121
description: Learn the workflow involved in configuring the Scenario Planning card.
products:
  - Consumer Goods
release: "264"
---
# Scenario Planning Card Configuration

Learn the workflow involved in configuring the Scenario Planning card.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

Configuring the Scenario Planning card involves these steps:

1. Enable scenario planning for a promotion by selecting Enable Scenario Planning card in the promotion template.
2. Specify the adjustment KPIs that you want to appear in the Scenario Planning card by using the Adjustment KPI 1, Adjustment KPI 2, and Adjustment KPI 3 fields in the promotion template.
3. For the KPI definitions that you want to appear in the Scenario Comparison table, specify the subset as Promotion Scenarios when you add the KPI definitions to the KPI set associated with the promotion template.
4. Based on the current promotion phase, specify whether scenario planning must be disabled by using the Promo Phases Cleaning setting in the promotion template.