---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b12922251e38d9acd59566944865d7321b28a1c268ba6a5ef793a795f22b1d7
title: Understanding How Edited KPI Values are Distributed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_distribution_of_edited_kpi_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_distribution_of_edited_kpi_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac84a1d370e237b3928858dcf8c9f9ce23d1c122ad845efc3c6c84348bc9b11e
description: A KPI’s Distribution Order, Distribution Type (Time Hierarchy), and Distribution Type (Planning Hierarchy) fields determine how an editable or editable calculated KPI value is distributed in the Promotion Summary Sheet.
products:
  - Consumer Goods
release: "264"
---
# Understanding How Edited KPI Values are Distributed

A KPI’s Distribution Order, Distribution Type (Time Hierarchy), and Distribution Type (Planning Hierarchy) fields determine how an editable or editable calculated KPI value is distributed in the Promotion Summary Sheet.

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

The distribution order options are:

- Time -> Planning Hierarchy
- Planning Hierarchy ->Time

The distribution type options for time and planning hierarchy are:

- Metric (KPI)—The edited total or weekly value is distributed across all the planning hierarchy nodes based on the values of the KPI that is set as the metric for distribution. For the time hierarchy, the distribution is based on the values of the KPI that is set as the metric for distribution. The KPI values are redistributed whenever the value of a metric KPI changes.
- Copy—The edited total or weekly value is copied across all the planning hierarchy nodes.
- Equal—The edited total or weekly value is distributed equally to all the immediate lower-level nodes in the planning hierarchy. Across the time hierarchy, the edited total value is distributed proportionally based on the number of days of each week that are included in the promotion.
- WDSP—This distribution type is applicable only for distributing values along the time dimension. The entered values are distributed using the week day share profile.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note

- For distribution across the planning hierarchy, tactics without products aren’t considered. When distributing across weeks, the weeks that aren’t relevant to a product or tactic aren’t considered.
- For distribution across a time hierarchy, the edited total value is distributed across all the weeks that have at least one day as part of the time scope of the KPI definition.

- **[Examples: KPI Value Distribution](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_kpi_distribution_example.htm&release=264.0.0&type=5)**  
    These example show how KPI values are distributed over planning hierarchy and time.
- **[Examples: KPI Value Distribution Based on Time Granularity](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_distribution_kpi_values_time_granularity.htm&release=264.0.0&type=5)**  
    These examples show how time granularity affects a calculation.
- **[Example: KPI Value Distribution When Edits For Months and Quarters is Enabled](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_distribution_of_edited_kpi_values_months_and_quarters.htm&release=264.0.0&type=5)**  
    When you enter a manual KPI value at the month or quarter level, the system distributes it down to weeks and subperiods using the merge rule instead of the time aggregation rule.