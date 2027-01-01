---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1dfda5867be7467261549cee06722438330852e965ae9b57261d4dbceb9020b9
title: Measure Your Business’ Performance with KPIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/concept_kpi_configurations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.concept_kpi_configurations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fd89d49ff32ae9a54654c26c535ce39166ea715da740158a8416536dcd24c0f
description: Key Performance Indicators (KPIs) measure promotion and account plan performance using monetary, volume, and percentage values. Configure KPI definitions, sets, and subsets to control how KPIs are calculated, grouped, and displayed to key account managers.
products:
  - Consumer Goods
release: "264"
---
# Measure Your Business’ Performance with KPIs

Key Performance Indicators (KPIs) measure promotion and account plan performance using monetary, volume, and percentage values. Configure KPI definitions, sets, and subsets to control how KPIs are calculated, grouped, and displayed to key account managers.

Calculate KPIs to understand how promotions and account plans perform based on current inputs.

For example, estimate promotion costs and sales, and assess the effectiveness of the allocated promotion budget. You can use this information to keep a tab on the available budget for upcoming promotions.

When you change KPIs in a customer business plan, the changes reflect in promotions and the account plan.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example Here’s an example of typical KPIs and how they interact with each other.

![Flowchart of how KPIs interact: Baseline plus Incremental Volume equals Planned Volume; Target Volume times Product Price equals Target Revenue; Planned Volume times Product Price equals Planned Revenue; and Target Revenue minus Planned Revenue equals the gap to target](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/kpis.png)

First, set a target for the period. The Target Revenue is calculated by multiplying the Target Volume with the Product Price. The Baseline is the volume you typically sell without any promotions. Incremental Volume is the volume you plan to sell with promotions. Planned Volume is the total volume you plan to sell, which is the sum of Baseline and Incremental Volume. The Planned Revenue is calculated by multiplying the Product Price with Planned Volume. You can now compare the Target Revenue and Planned Revenue to get the gap that you must fill to achieve your target. Use a hit and trial method to keep adding Incremental Volume until you fill the gap. After you’ve finalized the Incremental Volume, plan promotions that can help you sell the additional volume.

## KPI Definitions, KPI Sets, and KPI Subsets

Each KPI is set up as a KPI definition. In a KPI definition, define the formula to calculate the KPI, such as how the KPI is aggregated in the planning hierarchy and how the total value is calculated.

A KPI set is the group of KPI definitions that are used together in a promotion or account plan P&L. KPI set usage determines whether the KPI set is used for promotions, account plans, or other TPM financial objects such as rate-based funds, funds, or claims. For example, add all the promotion-related KPI definitions, such as Profit, to the Promotion KPI set and all the account-related KPI definitions, such as Cost, to the Account Plan KPI set. Based on this setup, a key account manager (KAM) can then see these KPIs in either the Promotion Summary sheet or on the Account P&L sheet.

![KPI sets](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/tpm_kpi_sets.png)

If you’re using a formula that includes other KPIs to calculate a KPI, and add the KPI to a KPI set, then all KPIs used in the formulas must be added to the same KPI set. You can choose to hide the KPIs used in the formulas.

![KPi definitions in a KPI set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/kpi_definition_kpi_set.png)

Create KPI subsets to group KPIs based on their usage, For example, add plan value KPIs to the Planning KPI subset and the latest estimate and actual value KPIs to the Monitoring KPI subset. To view KPI definition in the P&L grid by a promotion aspect, create the Display KPI subset. When adding a KPI to a KPI set, you can choose one or multiple KPI subsets depending on where you want the KPI to be shown. For a KAM to view the KPIs of a KPI subsets, the subsets must be assigned to the KAM. For example, when a KPI is added to the Execution and Monitoring KPI subset, a KAM can see the KPIs only when the Execution and Monitoring KPI subset is enabled in the user settings of the KAM.

Here’s the typical workflow for configuring KPIs:

![KPI configuration process](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/kpi_config_process_chart.png)

- **[Important KPI Settings](https://help.salesforce.com/s/articleView?id=ind.concept_kpi_mechanics.htm&release=264.0.0&type=5)**  
    To ensure that KPIs are calculated correctly and show accurate figures, define KPIs with appropriate settings. For example, KPIs that are meant for planning, add the KPIs to Plan KPI Set, and define the object scope for the set as Account.
- **[Types of KPIs](https://help.salesforce.com/s/articleView?id=ind.concept_create_kpi_definitions.htm&release=264.0.0&type=5)**  
    Define different types of KPIs depending on how you plan to use them. Use KPIs to read stored measures from CG Cloud Processing as input, calculate KPIs with formulas, enter KPI values manually, or use KPIs to validate other KPIs.
- **[Best Practices for Designing KPIs](https://help.salesforce.com/s/articleView?id=ind.concept_kpi_configurations_best_practices.htm&release=264.0.0&type=5)**  
    Before creating KPIs, plan how each one fits with existing KPIs, integrations, and org limits, and decide where real-time reporting KPIs are written back and read from to keep values current.
- **[KPIs for Real-Time Reports](https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_best_practices_kpidesign.htm&release=264.0.0&type=5)**  
    When you plan to use a KPI in a real-time report (RTR), configure the KPI as a read, calculated, or editable (written back) KPIs.
- **[KPI Definitions](https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_kpi_map_definition_parent.htm&release=264.0.0&type=5)**  
    Use KPI definitions to control how individual KPIs are displayed, aggregated, and calculated in the planning hierarchy, including how their totals are derived.
- **[Aggregate BOM Component Values to Standard Products in Promotions](https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_bom_component_aggregation.htm&release=264.0.0&type=5)**  
    Use the BOM Component Aggregation KPI definition type to aggregate sales and spend data directly from BOM components to their corresponding standard products for improved analysis and planning.
- **[Read BOM Component Writeback Data into Customer Business Plans](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_bom_compt_aggr_cbp.htm&release=264.0.0&type=5)**  
    Aggregate BOM component writeback values from promotions into their standard products within a Customer Business Plan, so you can see how bundles like display shippers or multipacks affect standard product performance.
- **[KPI Sets](https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_kpi_set_overview.htm&release=264.0.0&type=5)**  
    A KPI set includes KPIs or measures that help evaluate promotions, account plans, funds, rate-based funding, claims, and reporting. Depending on the usage of a KPI, associate one or more KPIs with a KPI set.
- **[KPI Maps](https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_kpi_map_parent.htm&release=264.0.0&type=5)**  
    KPI maps link Salesforce fields on promotions, tactics, and funds to the KPI values calculated and stored in CG Cloud Processing Service, so those values sync back to your records.