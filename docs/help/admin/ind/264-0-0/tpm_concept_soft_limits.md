---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb3f71b4fda7de810fc059089a9a707832a8485da05c6e864e232949e557d49c
title: Soft Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_soft_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_soft_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1fbddaa57573f9bd77b897b2c4872532d04bf1cfe866c6d3fe65a69af3954e22
description: Consumer Goods Cloud Trade Promotion Management controls some of its processes by using limitations to ensure convenient response times.
products:
  - Consumer Goods
release: "264"
---
# Soft Limits

Consumer Goods Cloud Trade Promotion Management controls some of its processes by using limitations to ensure convenient response times.

For example, a key feature in the app is planning trade promotions and reviewing the impact of promotions at the account level. A key account manager (KAM) can leverage daily and weekly input data about products, sales, volumes, cost of goods, baselines, and more. While planning and reviewing promotions, the KAM can access key performance indicators (KPIs) to verify how promotional tactics change the promotion's effectiveness. These calculations require strong computation engines and handling of millions of data cells. But the computing capacity for the results in a specific response time is limited by various parameters, such as available computational resources, bandwidth, memory, or rendering limitations in the user interface.

This list describes input limits to consider while designing the calculation schemes and identifying and setting up business scenarios. The list also mentions limits for other business processes. The app considers most of the limits as soft limits—you can exceed a single dimension’s limit if other dimensions are significantly below the limit. Extending these limits requires adapting software settings and getting the necessary reviews and approvals. Many input parameters affect the processing complexity of promotions, including:

- Number of products in a promotion
- Number of products per category in a promotion
- Number of read, writeback, and calculated KPIs
- Number of tactics within a promotion
- Duration of a promotion
- Amount of supportive TPM data in Cloud Processing Services, such as baseline information and sales actuals

No straightforward checksum exists if a promotion based on these parameters is calculated easily or drives the computation engine to its internal limits. Many additional factors, such as how complicated the KPI’s calculation rules are or how deep the KPIs are nested, are relevant. The most reliable indication is the cross-product of the number of products, tactics, KPIs, and weeks because the computation engine internally spins up a data-cell structure on those dimensions.

The product of these four dimensions is only an indicator and isn’t a guarantee to determine the feasibility of computing a promotion scenario. Factors such as product hierarchies and aggregation levels can further create additional data cells inside the computation engine.

- **[Limit Example: Promotion](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_limit_example_promotion.htm&release=264.0.0&type=5)**  
    Find example scenarios showing how the products, tactics, KPIs, and weeks soft limits for a promotion combine, and when slightly exceeding one limit is still supported.
- **[General Soft Limits](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_general_soft_limits.htm&release=264.0.0&type=5)**  
    See the general soft limits for Consumer Goods Cloud Trade Promotion Management. These soft limits aren’t related to a particular business process, but are required to define the framework.
- **[Soft Limits of Account Plan](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_account_plan_soft_limits.htm&release=264.0.0&type=5)**  
    Find the recommended soft limits for account plan-related configurations, such as the number of KPIs, planning products, claims, and manual inputs allowed per sales org per year.
- **[Soft Limits of Promotion](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_promotion_soft_limits.htm&release=264.0.0&type=5)**  
    See the soft limits for promotion.
- **[Soft Limits of Trade Calendar](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_trade_calender_soft_limits.htm&release=264.0.0&type=5)**  
    Review the soft limits that apply to the Trade Calendar, including the maximum customers, promotions, and months that you can select in a view.
- **[Soft Limits of Funds](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_funds_soft_limits.htm&release=264.0.0&type=5)**  
    Lists the soft limits for fund-related objects, such as the number of multi-fund transactions or KPIs allowed per fund, and whether each limit is enforced.
- **[Soft Limits of Rate-Based Fundings](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_rate_based_fundings_soft_limits.htm&release=264.0.0&type=5)**  
    Rate-based fundings (RBFs) provide an alternative way to handle the management of trade budgets. RBFs ensure a fair distribution of the trade budget and better brand and category management.
- **[Soft Limits of Claims](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_payments_soft_limits.htm&release=264.0.0&type=5)**  
    Promotions involve compensating retailers for promotion tactics. This compensation is reflected in TPM as claims linked to the associated tactic.
- **[Soft Limits of Real-Time Reporting](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_real_time_reporting_rtr_soft_limits.htm&release=264.0.0&type=5)**  
    Find the soft limits for real-time reporting elements, such as scorecard columns and rows, FlatList size, report time frame, and export size.