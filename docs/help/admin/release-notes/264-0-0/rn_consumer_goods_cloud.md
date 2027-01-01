---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80378a43af565d96b902d1436bab904a2fb5fbbeac0b98051f0ae0fffea3fc39
title: Consumer Goods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_consumer_goods_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_consumer_goods_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60c0951336324a1d2c3414eb71dd1022686545666522cef4ef732b391a23390c
description: Retail Execution for Consumer Goods runs on the Salesforce Platform for enterprise scale and seamless B2B Commerce integration. Field teams gain unified master data, Enterprise Territory Management (ETM), and customizable mobile experiences. Capture complex Consumer Goods orders accurately with guided workflows, reusable order specifications, and the Penny Perfect Calculator for configurable enterprise pricing. Managed package capabilities now support customization of trade calendar and account plan headers, abort job chains to protect business-critical processing, and enhance field security by using system browser authentication.
products:
  - Cross Cloud
release: "264"
---
# Consumer Goods

Retail Execution for Consumer Goods runs on the Salesforce Platform for enterprise scale and seamless B2B Commerce integration. Field teams gain unified master data, Enterprise Territory Management (ETM), and customizable mobile experiences. Capture complex Consumer Goods orders accurately with guided workflows, reusable order specifications, and the Penny Perfect Calculator for configurable enterprise pricing. Managed package capabilities now support customization of trade calendar and account plan headers, abort job chains to protect business-critical processing, and enhance field security by using system browser authentication.

- **[Retail Execution](https://help.salesforce.com/s/articleView?id=release-notes.rn_retail.htm&release=264.0.0&type=5)**  
    Retail Execution for Consumer Goods now runs directly on the Salesforce Platform, unlocking next-level enterprise scale, speed, and deployment flexibility. Built on a unified object model, Retail Execution connects Consumer Goods Cloud with B2B Commerce through shared orders and pricing, giving you one source of truth across channels. Field teams share standard master data across on-platform systems, clouds, and Internal Organization Units (IOUs). To align territories and operate in a modern Lightning UI, field teams manage the business by using Enterprise Territory Management (ETM). Developers can customize mobile experiences, data models, and operational rules in both the platform and managed package versions. Improve Consumer Goods order accuracy with Capture Accurate Consumer Goods Orders with Penny Perfect Calculator and Penny Perfect Calculator for Consumer Goods Orders.
- **[Visual Studio Code Based Modeler](https://help.salesforce.com/s/articleView?id=release-notes.rn_retail_vscode_modeler.htm&release=264.0.0&type=5)**  
    Enhance mobile security and data scoping efficiency by enabling system browser authentication.
- **[Trade Promotion Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_tpm.htm&release=264.0.0&type=5)**  
    Configure promotions faster and streamline Tableau Next analytics setup with prebuilt skills from the Salesforce Skills library. Increase the usability and flexibility of trade calendar and account plan pages by adapting their headers to customer business processes. Aborting a job chain from Apex immediately stops a backlog of accumulated jobs from delaying business-critical processing. This process prevents queue delays that could otherwise stretch beyond a day. Drive better trade promotion results with an optimized planning experience tailored to your users' daily workflows. You can now adapt grid navigation to fit your planners' needs and support more Product Category Share records per user on the trade calendar. You can create resilient browser tests for TPM grids, search picklists in promotion wizards to find values quickly, and use Calculation Insights to review KPIs in context.

## Consumer Goods Release Note Changes by Month

We made these additions and changes to published release notes.

### December 2026

- **Trade Promotion Management**: [Apply Promotion Changes to Accruals Only After Approval](https://help.salesforce.com/s/articleView?id=release-notes.rn_tpm_accural_promotion_changes_approval.htm&release=264.0.0&type=5 "Prevent unapproved promotion changes from prematurely affecting financial accruals. You can now specify the promotion phases where changes to rates, dates, or products require approval before updating accruals. During review phases, planners can see saved edits in planning views while accruals continue using the last approved rule values. After the promotion returns to an active accrual phase, the next cycle applies the approved changes. If an approver rejects the changes, restore the original values before moving the promotion back to an accrual-eligible phase so that accruals continue using the last approved rule.") (Updated the week of December 7, 2026)
    - Added a release note to announce phase-based approval controls for promotion changes affecting financial accruals.
- **Trade Promotion Management**: [Control Manual Overrides on Dynamic Product Filters](https://help.salesforce.com/s/articleView?id=release-notes.rn_tpm_dynamic_product_filters.htm&release=264.0.0&type=5 "You can now hide the include and exclude options on dynamic product filters so that your users can't remove matched products or manually re-add excluded products. When the product definition policy includes Dynamic, setting Dynamic Product Filter Controls controls to Disabled removes the checkboxes from the filter. By default or when set to Enabled, the checkboxes remain visible.") (Updated the week of December 7, 2026)
    - Added a release note to announce hiding include and exclude options on dynamic product filters.
- **Trade Promotion Management**: [Changed Apex Class in Trade Promotion Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_tpm_abort_job_chain.htm&release=264.0.0&type=5 "Do more with changed Trade Promotion Management Apex class.") (Updated the week of December 7, 2026)
    - Added a release note to announce the Apex class update related to choosing KPI precision for custom profit and loss exports.

### November 2026

- **Trade Promotion Management**: [See Calculated Accruals in Promotion P&Ls](https://help.salesforce.com/s/articleView?id=release-notes.rn_tpm_calc_accruals_promotion_pl.htm&release=264.0.0&type=5 "See a promotion’s accrued amounts next to its planned spend directly in the promotion P&L, instead of checking Data Cloud or accrual reports separately. A Data Cloud Read KPI gets calculated accruals from Data Cloud for the promotion’s tactics and products. You can write the values back so customer business plans, claims, and funds can use them after you calculate the promotion.") (Updated the week of November 2, 2026)
    - Added a release note to announce viewing accrued amounts directly in the promotion P&L.
- **Trade Promotion Management**: [Configure Product Fields in Account Plan P&L Downloads](https://help.salesforce.com/s/articleView?id=release-notes.rn_tpm_configure_product_fields.htm&release=264.0.0&type=5 "Add the custom product attributes your planners need, such as product code or category, to Account Plan P&L CSV downloads, so planners can analyze key product metrics without manual data manipulation. You can choose which Product2 fields appear with the product name in the Account Plan P&L grid and CSV download. Column headers property includes default values, so after install or upgrade, the grid and download work as before until you change the configuration.") (Updated the week of November 2, 2026)
    - Added a release note to announce custom product attributes in the Account Plan P&L grid and CSV downloads.
- **Trade Promotion Management**: [Control Category Access Checks When Copying Promotions](https://help.salesforce.com/s/articleView?id=release-notes.rn_tpm_control_category_access.htm&release=264.0.0&type=5 "Copy or derive a promotion when you have read/write access to the categories that apply to it, so extra product-share categories left over from creation don’t block you. On each sales organization, set Promotion Access Source to use either Product Shares or Effective Categories. With Effective Categories, access checks follow the categories tied to products in the promotion. New and upgraded sales organizations keep Product Share, the previous behavior, until you change the setting.") (Updated the week of November 2, 2026)
    - Added a release note to announce category-based access checks when copying or deriving promotions.
- **Trade Promotion Management**: [Account for Claim Adjustments in Accrual Calculations](https://help.salesforce.com/s/articleView?id=release-notes.rn_tpm_claim_adjustment_accrual_calc.htm&release=264.0.0&type=5 "When you adjust a closed claim, accrual reports keep the original payout and record the correction date. When you replace a deduction claim or reverse a manually created claim, accrual data keeps the original paid amount and adds a correction entry on the day of the adjustment. Both entries appear in the accrual claim data and, per tactic and product, in your accrual reports. Use this behavior to keep a clear audit trail in your accrual reports when closed claims change.") (Updated the week of November 2, 2026)
    - Added a release note to announce audit trails in accrual reports for closed claim adjustments.

### October 2026

- **Trade Promotion Management**: [Build More Reliable Automated Tests for Trade Promotion Management Grids](https://help.salesforce.com/s/articleView?id=release-notes.rn_tpm_build_automated_testsxml.htm&release=264.0.0&type=5 "Create resilient browser tests for Trade Promotion Management (TPM) grids and the Trade Planning page with stable, versioned HTML data attributes. To create the test automation scripts that interact with TPM data grids, use the automation attributes. Identify grids, rows, columns, cells, and Trade Calendar promotion groups without relying on generated CSS classes, pixel positions, React structures, or Document Object Model (DOM) child order. The attributes don’t affect grid calculations, stored data, permissions, or user interactions.") (Updated the week of October 5, 2026)
    - Added a release note to announce the Reliable Automated Tests for Trade Promotion Management Grids.
- **Trade Promotion Management**:[Gain Full Insight into Trade Promotion Management P&L Calculations](https://help.salesforce.com/s/articleView?id=release-notes.rn_tpm_insight_pnl_calcuation.htm&release=264.0.0&type=5 "Get complete visibility into the calculation logic behind Trade Promotion Management (TPM) profit and loss (P&L) values. Use Calculation Insights to review key performance indicators (KPIs) for the current context, trace formulas and dependencies across the calculation chain, and troubleshoot unexpected values without escalating for investigation.") (Updated the week of October 5, 2026)
    - Added a release note to announce the new Calculation Insights tool.
- **Trade Promotion Management**: [Find Values Quickly by Searching Picklists in Promotion Wizards](https://help.salesforce.com/s/articleView?id=release-notes.rn_tpm_searchable_picklists.htm&release=264.0.0&type=5 "Search picklists in promotion wizards to find values quickly without scrolling through every option. Type part of a name to narrow the list as you go, especially on long lists, such as Promotion Template, Account, and Brand. Search works for standard fields and custom attributes when a Salesforce admin enables it for that picklist. Use search when you create, copy, derive, or edit promotions.") (Updated the week of October 5, 2026)
    - Added a release note to announce the Search Picklist feature in Promotion Wizard.

### August 2026

- No changes since the initial publication.