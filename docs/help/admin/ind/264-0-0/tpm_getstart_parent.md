---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eabbb4738e8635125072f2c3c7e10c008dafdcff355c535121391253f6c470ae
title: Set Up Trade Promotion Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_getstart_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_getstart_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6b0e5fcb21359068a5f14abe51929634e8f46b2ddf2ae3f334374faac688c30
description: Use Trade Promotion Management (TPM) to plan, budget, present, and run promotions. TPM gives you a single view of all active promotions and provides tools for evaluating and refining your promotions to improve performance.
products:
  - Consumer Goods
release: "264"
---
# Set Up Trade Promotion Management

Use Trade Promotion Management (TPM) to plan, budget, present, and run promotions. TPM gives you a single view of all active promotions and provides tools for evaluating and refining your promotions to improve performance.

To use TPM, you need the LightningTradePromotionPkg and Trade Promotion Management licenses. To activate these licenses, contact your Salesforce account executive.

- **[Get Help for Salesforce Trade Promotion Management](https://help.salesforce.com/s/articleView?id=ind.tpm_intro.htm&release=264.0.0&type=5)**  
    Trade Promotion Management (TPM) helps you plan, execute, and measure promotions for retailers across the full promotion lifecycle, using an architecture that syncs data between Salesforce and a processing service for KPI calculations.
- **[Get Started with Trade Promotion Management](https://help.salesforce.com/s/articleView?id=ind.tpm_parent_landing_page.htm&release=264.0.0&type=5)**  
    Find links to get oriented to Trade Promotion Management (TPM), learn its core and advanced features, and prepare for your implementation.
- **[Consumer Goods Cloud Trade Promotion Management Data Model](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_tpm_datamodel.htm&release=264.0.0&type=5)**  
    The Trade Promotion Management (TPM) data model is used to manage promotions, tactics, funds, and claims for customers and their products. You can use TPM to increase your market share or introduce new products to strengthen your brand.
- **[Install the Consumer Goods Cloud Managed Package](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_user_permissions_and_access.htm&release=264.0.0&type=5)**  
    To use Trade Promotion Management deploy the Consumer Goods Cloud managed package.
- **[Soft Limits](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_soft_limits.htm&release=264.0.0&type=5)**  
    Consumer Goods Cloud Trade Promotion Management controls some of its processes by using limitations to ensure convenient response times.
- **[Manage Multiple Markets](https://help.salesforce.com/s/articleView?id=ind.tpm_sales_org_parent.htm&release=264.0.0&type=5)**  
    Use sales organizations to segment data, business processes, and configurations by market, such as by geography or account team, without creating separate Salesforce orgs.
- **[Create and Organize Customers](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_customer_data_management.htm&release=264.0.0&type=5)**  
    Create a customer record for every retail store, chain, restaurant, wholesaler, or ecommerce entity you run TPM promotions with, then organize related customers into a hierarchy.
- **[Create and Organize Products for Promotions](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_admin_product_management.htm&release=264.0.0&type=5)**  
    Create and manage products in Salesforce, or use those imported from your ERP, and plan promotions for a full product hierarchy or a specific group.
- **[Import Data by Using MuleSoft Direct](https://help.salesforce.com/s/articleView?id=ind.tpm_mulesoft_integration.htm&release=264.0.0&type=5)**  
    Connect accounts, products, and hierarchies from ERP and other third-party systems to Consumer Goods Cloud through the prebuilt APIs in MuleSoft Direct, without leaving Salesforce.
- **[Copy Processing Services Data to a Sandbox](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_sandbox_data_source_clone.htm&release=264.0.0&type=5)**  
    After you clone or refresh a sandbox, copy the CG Processing Services data when no operations occur in the source org. This practice ensures that your sandbox is a replica of the source org.
- **[Reactivate Custom Calendar After Cloning a Sandbox](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_reactivate_custom_calendar.htm&release=264.0.0&type=5)**  
    When you create or refresh your sandbox without cloning the data, and if your sales organization has custom calendar and business years, then reactivate the custom calendar on Salesforce.
- **[Manage Users](https://help.salesforce.com/s/articleView?id=ind.tpm_manage_users.htm&release=264.0.0&type=5)**  
    To control a user’s access based on their roles and responsibilities, assign them the appropriate license, permission set license, and permission sets. And to restrict the accounts and products that a user can manage, create user settings.
- **[Create Account-Specific Product Lists](https://help.salesforce.com/s/articleView?id=ind.tpm_task_admin_manage_prod_assortment.htm&release=264.0.0&type=5)**  
    An account-specific product list, either global or time-dependent with up to 1,000 products, limits an account plan or customer business plan to only the products relevant to that account.
- **[Sync Data with CG Cloud Processing Services](https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_sync_data_overview.htm&release=264.0.0&type=5)**  
    Use SF Data Sync to replicate changed sales org, product, customer, and template data from your Salesforce org to Consumer Goods Cloud Processing Services, as a batch, continuously, or on a schedule.
- **[Measure Your Business’ Performance with KPIs](https://help.salesforce.com/s/articleView?id=ind.concept_kpi_configurations.htm&release=264.0.0&type=5)**  
    Key Performance Indicators (KPIs) measure promotion and account plan performance using monetary, volume, and percentage values. Configure KPI definitions, sets, and subsets to control how KPIs are calculated, grouped, and displayed to key account managers.
- **[Track Your Spending with Fund Management](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_admin_fund_management.htm&release=264.0.0&type=5)**  
    A fund holds a promotion budget, fixed or rate-based, for a customer, customer-category, or customer-brand combination. Finance managers allocate funds that key account managers spend and transfer between accounts.
- **[Review Your Sales Targets with TPM Account Plans](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_admin_account_plan_parent.htm&release=264.0.0&type=5)**  
    In TPM, you can see the aggregated KPI for a customer and product combination for a timeframe by using an account plan, which shows a profit and loss overview of an account.
- **[Data Cloud for Consumer Goods Cloud](https://help.salesforce.com/s/articleView?id=ind.cg_tpm_concept_data_cloud.htm&release=264.0.0&type=5)**  
    Integrate Consumer Goods Cloud with Data Cloud to support account segmentation and give sales reps consumer insights and store-level product performance.
- **[Set Up Promotions](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_admin_promotion.htm&release=264.0.0&type=5)**  
    A promotion is a marketing and communication activity that boosts a product’s sales volume and revenue, and thereby helps enhance the brand’s long-term value.
- **[Accrual Engine](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_accruals.htm&release=264.0.0&type=5)**  
    The accrual engine calculates the debt you owe for rebate, loyalty, and promotion or claim programs using configurable rules and tiered rate structures. It runs on Data Cloud and consumes Data Cloud credits.
- **[Trade Calendar View](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_what_is_the_trade_calendar.htm&release=264.0.0&type=5)**  
    The Trade Calendar view allows you to see events and promotions on a single screen and provides the key account manager (KAM) with a console to plan trade promotions. This calendar helps the KAM plan events or promotions, identify gaps and opportunities, and monitor execution.
- **[TPM Trade Planning Component Configuration and Customization](https://help.salesforce.com/s/articleView?id=ind.tpm_trade_planning_component.htm&release=264.0.0&type=5)**  
    Use the TPM Trade Planning component to tailor the Trade Calendar and Account Plan pages. It’s available as part of the Trade Promotion Management (TPM) managed package. Add the TPM Trade Planning component to a Lightning page and configure it with no code, or wrap its exposed Lightning web component to customize it with code.
- **[Settle Promotion Costs with Claims Management](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_setup_promotion_execution.htm&release=264.0.0&type=5)**  
    After the tactics of a promotion are executed, retailers send payments requests (claims) as compensation for the expenses they incurred for executing the planned tactics. You can either manually create claim records or import these records from a third-party system.
- **[Analyze Your Data with Reporting and Analytics](https://help.salesforce.com/s/articleView?id=ind.tpm_reporting_analytics.htm&release=264.0.0&type=5)**  
    Use the multiple reporting options available in TPM to analyze data that’s stored in processing services and in Salesforce.
- **[Export KPIs for Third-Party Systems](https://help.salesforce.com/s/articleView?id=ind.tpm_extract_data.htm&release=264.0.0&type=5)**  
    To use TPM data in downstream systems, such as Trade Promotion Effectiveness, or to store TPM data as backup in a data lake outside of CG Cloud Processing Service, export KPIs as CSV files.
- **[Integrate Trade Promotion Management Data with Data 360 for Enhanced Insights](https://help.salesforce.com/s/articleView?id=ind.tpm_integrate_tpm_data_with_data_cloud.htm&release=264.0.0&type=5)**  
    Centralize Trade Promotion Management writeback KPIs in Data 360 to analyze them alongside other business data and build reports and dashboards without manual CSV exports.
- **[Understanding How KPI Values are Calculated](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_trade_promotion_management_calculation_engine.htm&release=264.0.0&type=5)**  
    Consumer Goods Cloud Trade Promotion Management (TPM) uses key performance indicators (KPIs) to measure performance at the promotion and account plan level.
- **[Gain Insight into P&L Calculations with Calculation Insights](https://help.salesforce.com/s/articleView?id=ind.tpm_insight_pnl_calcuation.htm&release=264.0.0&type=5)**  
    Get full visibility into profit and loss (P&L) calculations across Trade Promotion Management (TPM). You can now view detailed calculation breakdowns for promotion, Customer Business Plan (CBP), account plan, claim, and rate-based funding (RBF) P&Ls.
- **[Smart UI](https://help.salesforce.com/s/articleView?id=ind.smart_ui.htm&release=264.0.0&type=5)**  
    Smart UI lets you configure promotion screens without code and plan an entire promotion, including tactics and products, in a single Edit mode session instead of saving each step separately.
- **[Use Stable Attributes to Automate Trade Promotion Management Grids](https://help.salesforce.com/s/articleView?id=ind.tpm_stable_atrribute_automate_grids.htm&release=264.0.0&type=5)**  
    Use stable, versioned HTML data attributes to identify Trade Promotion Management (TPM) grids, rows, columns, cells, and Trade Calendar promotion groups in browser tests.
- **[Customize Your Lists](https://help.salesforce.com/s/articleView?id=ind.tpm_customize_your_lists.htm&release=264.0.0&type=5)**  
    Use custom metadata types to customize columns, filters, and the logic to retrieve the data for lists.
- **[Frequently Asked Questions](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_admin_cg_cloud_frequently_asked_questions.htm&release=264.0.0&type=5)**  
    Get answers to the most frequently asked questions about Trade Promotion Management.