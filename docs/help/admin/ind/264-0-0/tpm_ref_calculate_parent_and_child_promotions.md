---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7514760055db3d9a80453c5039da3deb50ff18b9e493a9d4b9e8ac436cdcd0f0
title: Calculate Parent and Child Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_ref_calculate_parent_and_child_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_ref_calculate_parent_and_child_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb40286eff785666841cd5cc68792df44c77a8555153ad5b0ce5a00ae0b31d66
description: The system calculates the KPIs of child promotions based on the KPI configuration of the child promotion KPI set. After all the child promotions are calculated, the system calculates the parent promotion by aggregating the KPI values of child promotions.
products:
  - Consumer Goods
release: "264"
---
# Calculate Parent and Child Promotions

The system calculates the KPIs of child promotions based on the KPI configuration of the child promotion KPI set. After all the child promotions are calculated, the system calculates the parent promotion by aggregating the KPI values of child promotions.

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

For the KPI definitions included in the KPI set of the parent promotion that aggregates data from child promotions, ensure that the aggregation mode is selected as Custom. Use the Aggregation Category field￼ of the promotion and Read Code field of the KPI definition to aggregate the KPI values of child promotions for the parent promotion. For each parent promotion, the system looks for promotions that match the aggregation category to identify the child promotions. After the system identifies the child promotions, it aggregates the KPI values for the parent promotion based on all Read Code fields. For example, the system aggregates the values of all KPI definitions with Read Code SHIP that are available for child promotions for the parent promotion. 

- **[Assign a Child Promotion Template to a Promotion Template](https://help.salesforce.com/s/articleView?id=ind.tpm_task_child_promotion_templates.htm&release=264.0.0&type=5)**  
    Assign a child promotion template to a parent template to enable copying, deriving, or pushing promotions, including pushing promotions to lower planning levels.