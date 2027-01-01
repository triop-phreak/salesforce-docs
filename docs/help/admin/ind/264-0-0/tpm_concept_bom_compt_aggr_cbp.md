---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5798ab90df9434695a447f96b18b6b4bd93eb9ed97eb684660898a02c7ef709f
title: Read BOM Component Writeback Data into Customer Business Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_bom_compt_aggr_cbp.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_bom_compt_aggr_cbp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cba8f36fa41d1d6fa594795d218d711727afebecfff5f89422d14ea9a9cd9c7a
description: Aggregate BOM component writeback values from promotions into their standard products within a Customer Business Plan, so you can see how bundles like display shippers or multipacks affect standard product performance.
products:
  - Consumer Goods
release: "264"
---
# Read BOM Component Writeback Data into Customer Business Plans

Aggregate BOM component writeback values from promotions into their standard products within a Customer Business Plan, so you can see how bundles like display shippers or multipacks affect standard product performance.

### Required Editions

The BOM Component Aggregation KPI definition record type, previously available only in the promotion scope, now extends to the account plan scope.

Aggregate component writeback values into standard products within a Customer Business Plan (CBP) to view how promotional volumes impact standard product performance.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Unlimited, Einstein 1, and Agentforce 1 editions with Consumer Goods Cloud Trade Promotion Management</td></tr></tbody></table>

When promotions contain BOM components, such as display shippers, multipack configurations, or promotional bundles, the TPM calculation engine calculates KPI values at the component level. If the promotion KPI has writeback enabled with a storage level of `BomComponent`, the system writes these values to promotion measure result tables with a writeback code.

To aggregate these component writeback values into standard products within a Customer Business Plan (CBP), use two interconnected KPIs:

- A read-type KPI that reads the BOM component writeback values from the promotion measure result tables.
- A BOM component aggregation KPI that aggregates promotion-level BOM component writebacks and maps them to the standard product from which each component was defined.

When you plan promotions with BOM components, you can visualize the impact on standard products at the account level. The CBP grid aggregates BOM component impact and shows it at the standard product level. This consolidated view helps you understand how bundled promotions affect individual product performance.

If a CBP scenario excludes a promotion, the aggregation excludes its BOM component values. Recalculate the CBP to update the shown values.

During CBP processing, the calculation engine applies BOM component aggregation logic to promotion-scoped and tactic-scoped KPIs through the account-level read KPI.

To activate BOM component processing during calculations, add BOM component aggregation KPIs to a KPI set, and then click **Update Configuration**. The system sets the `bomcomponentsrequired` flag.

## Limitations and Considerations

Read these key considerations for BOM component aggregation.

- Define up to 15 BOM component aggregation KPIs for each KPI set for the CBP.
- Promotions: BOM component-level promotion writebacks continue to work as before.
- Real-Time Reporting (RTR): BOM component aggregation KPI writebacks happen at the standard product level. Component writebacks in promotions are unaffected.
- KPI Exports: Exports use the writeback tables from standard products and BOM components based on existing configurations.
- Funds and Claims: BOM component consideration isn't applicable.
- Discontinued Products: If defined rules include a standard product in the CBP, the system reads the promotion writeback from the component into that standard product, even if the product is discontinued.
- Scenario Planning: BOM component aggregation values update when you add promotions to or remove them from a CBP scenario.
- Performance: Because each additional BOM component aggregation KPI adds marginal overhead, validate performance with real-time business cases. Monitor performance for plans with many products and BOM components.
- Due to a current limitation during CBP processing, aggregation applies only when the header and the component belong to the same category, even if they're from different subcategories or brands.

## Prerequisites

Before you configure BOM component aggregation KPIs for the CBP, verify your BOM structure, promotion writebacks, and CBP KPI set.

For the BOM structure, verify that:

- BOM headers and components are defined in the product hierarchy.
- Product Parts records link BOM components to their standard products.
- The `Is_Bill_of_Material__c` field on parent products is set to `true`.

For promotion writebacks, verify that:

- A writeback-enabled KPI at the BOM component level, such as Planned BOM Component Volume with the writeback code `PBC1`, exists on the promotion.
- The writeback level includes BOM Component.
- Values write back to the `weeklypromotionmeasureresult` or `monthlypromotionmeasureresult` table.

For the CBP KPI set, verify that:

- The KPI set for the CBP scope is identified.
- You have access to modify KPI definitions and KPI sets.
- The BOM Component Aggregation record type is available on the KPI Definition object.
- The KPI Definition object's BOM Component Aggregation record type includes the Account value for the Object Scope field.

- **[Configure BOM Component Aggregation KPIs for a Customer Business Plan](https://help.salesforce.com/s/articleView?id=ind.tpm_config_bom_kpi_cbp.htm&release=264.0.0&type=5)**  
    Perform these tasks to bring BOM Component Aggregation KPIs into a Customer Business Plan.
- **[Verify Your Configuration](https://help.salesforce.com/s/articleView?id=ind.tpm_verify_bom_aggr_config.htm&release=264.0.0&type=5)**  
    After updating the KPI set, verify that component aggregation is active.
- **[Troubleshoot the Configuration](https://help.salesforce.com/s/articleView?id=ind.tpm_troubleshoot_bom_config.htm&release=264.0.0&type=5)**  
    Check the possible causes and resolutions if the BOM component aggregation KPI wasn't detected when you updated the configuration.
- **[View Aggregated BOM Component Values](https://help.salesforce.com/s/articleView?id=ind.tpm_view_aggr_bom_values.htm&release=264.0.0&type=5)**  
    To view the aggregated BOM component volumes and direct sales for standard products, review the customer business plan.
- **[View Component Contributions with Debug Mode](https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_view_bom_components.htm&release=264.0.0&type=5)**  
    When you view a promotion or a customer business plan (CBP), you can identify and analyze aggregated component values. Identify an Aggregation KPI with the info icon that appears next to any KPI that aggregates BOM component values.

#### See Also

- [Create KPI Definitions](https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_create_kpi_definitions.htm&language=en_US)
- [Understanding How BOM Scope is Considered For Calculating KPI Values](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_considering_bom_scope_during_calculations.htm&language=en_US)