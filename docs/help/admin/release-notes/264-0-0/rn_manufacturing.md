---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65d7ba6aaf894a18f66aee0fb2609b9db59aa9feb4b40997bb5d164f5d16aa02
title: Manufacturing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_manufacturing.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_manufacturing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d73ff58d9fe0af6169a0977f6652468a9410da669a81f371dd1c05797ea96a0c
description: Enhance manufacturing operations with new capabilities across AI assistance, high-volume order management, enterprise pricing, analytics, and channel partner management. Industries Sales Assistance in Slack and custom agent building help teams automate routine tasks and respond to customers faster. Built-in order and pricing workflows bring ERP-level accuracy directly to sales reps, while Tableau Next analytics and Data 360-powered channel management drive operational visibility, financial accuracy, and stronger partner relationships.
products:
  - Cross Cloud
release: "264"
---
# Manufacturing

Enhance manufacturing operations with new capabilities across AI assistance, high-volume order management, enterprise pricing, analytics, and channel partner management. Industries Sales Assistance in Slack and custom agent building help teams automate routine tasks and respond to customers faster. Built-in order and pricing workflows bring ERP-level accuracy directly to sales reps, while Tableau Next analytics and Data 360-powered channel management drive operational visibility, financial accuracy, and stronger partner relationships.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Manufacturing Cloud is now Agentforce Manufacturing. You may see references to Manufacturing Cloud in our application and documentation.

- **[Agentforce for Manufacturing](https://help.salesforce.com/s/articleView?id=release-notes.rn_mfg_agentforce_parent.htm&release=264.0.0&type=5)**  
    Scale operations and increase productivity with Agentforce for Manufacturing. New AI-driven capabilities empower sales teams to collaborate in Slack using the Industries Sales Assistance agent template and accelerate warranty claim adjudication through the Warranty Claims Adjudication agent. With the new Agentforce Builder in Agentforce Studio, teams can easily build, customize, and deploy AI agents tailored to their needs.
- **[Streamline Manufacturing Orders with Guided Order Capture](https://help.salesforce.com/s/articleView?id=release-notes.rn_mfg_order_capture_integrated_pricing.htm&release=264.0.0&type=5)**  
    Confidently handle complex order specifications and dynamic pricing without risking billing or fulfillment errors. Use guided workflows with integrated pricing, reusable order specifications, assortments, and multi-unit-of-measure conversions to ensure correct billing and delivery roles across manufacturing orders.
- **[Simplify Manufacturing Sales Order Pricing with Advanced Calculations](https://help.salesforce.com/s/articleView?id=release-notes.rn_mfg_advanced_pricing_sales_orders.htm&release=264.0.0&type=5)**  
    Calculate precise prices directly on manufacturing sales orders using enterprise-grade pricing capabilities. Configure the pricing engine to mirror your ERP system's logic, supporting over 35 pricing calculation types, including customer hierarchies, volume discounts, promotions, and surcharges, to eliminate manual calculations and ensure invoice consistency.
- **[Accelerate Warranty Claim Refunds with Automated Parts Returns](https://help.salesforce.com/s/articleView?id=release-notes.rn_mfg_warranty_parts_return.htm&release=264.0.0&type=5)**  
    Initiate and manage warranty and recall parts return requests with a guided, pre-built service process. Distributors can now return faulty parts to the Original Equipment Manufacturers (OEM) within Manufacturing. This prebuilt process standardizes the return and refund workflow, reducing manual effort and improving accuracy across dealer operations.
- **[Tableau Next for Manufacturing](https://help.salesforce.com/s/articleView?id=release-notes.rn_mfg_tableau_next_parent.htm&release=264.0.0&type=5)**  
    Accelerate decision-making across manufacturing operations with Tableau Next Apps. Manufacturing Insights delivers data-driven dashboards that give clear visibility into account performance, product demand, and pricing through embedded analytics. Use the Account Performance Insights to identify revenue gaps, spot churn risks, and evaluate overall account health to prioritize high-value retention and growth. The Product Demand Insights tracks planned versus actual demand across accounts, enabling you to spot sales trends early and align supply with market demand. Pricing Insights help you evaluate price elasticity, analyze account discount ranges, and measure price sensitivity to protect margins during negotiations.
- **[Optimize Asset Service Management Operations](https://help.salesforce.com/s/articleView?id=release-notes.rn_mfg_aslm.htm&release=264.0.0&type=5)**  
    Improve field efficiency by creating crew timesheets across date ranges, resolving date conflicts, and tailoring field visibility and vehicle selection by user profile. Accelerate revenue with fast, error-free upsell and cross-sell quoting powered by Agentforce. Track unusable inventory separately to reflect damaged, expired, or lost stock while keeping available stock levels accurate.
- **[Streamline Rebate Processing with Advanced Accrual and Payout Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_mfg_chrm.htm&release=264.0.0&type=5)**  
    Optimize rebate and accrual operations by leveraging the Data Processing Engine (DPE) on Data 360 to model granular calculations that match real commercial agreements, including flat, tiered, and growth-based structures. The new capabilities automatically handle mid-period rate or benefit updates, adjusting accruals and payouts dynamically to eliminate manual rework. This gives Finance teams a clear, at-a-glance view of accrual summaries while efficiently generating accurate, auditable rebate payouts at scale.
- **[Setup with Agentforce](https://help.salesforce.com/s/articleView?id=release-notes.rn_mfg_set_up_with_coding_agent.htm&release=264.0.0&type=5)**  
    Simplify administrative tasks by using the new AI-powered agent in Setup.
- **[New and Changed Objects for Manufacturing](https://help.salesforce.com/s/articleView?id=release-notes.rn_mfg_new_changed_objects.htm&release=264.0.0&type=5)**  
    Do more with the new and updated objects for Manufacturing.
- **[New Connect REST APIs in Manufacturing](https://help.salesforce.com/s/articleView?id=release-notes.rn_manufacturing_new_and_changed_connect_apis.htm&release=264.0.0&type=5)**  
    Do more with the new Connect REST API resources available in Manufacturing.

## New and Enhanced Common Features for Agentforce Manufacturing

Agentforce Manufacturing includes access to some features that are available across clouds and products in Industries. Use these features to extend and customize Agentforce Manufacturing based on your business needs.

- [Action Plans](https://help.salesforce.com/s/articleView?id=release-notes.rn_action_plans.htm&release=264&type=5&language=en_US)
    
    Scale and track complex business processes by reporting on action plan owners and targets, creating up to 200 tasks per action plan, and assigning dependent tasks before their parent tasks are complete.
- [Actionable List with Data 360 Data Model Objects](https://help.salesforce.com/s/articleView?id=release-notes.rn_actionable_list_dmo_overview.htm&release=264&type=5&language=en_US)
    
    Build targeted client lists by filtering unified Data 360 data alongside CRM fields. Refresh list membership on demand, assign members based on your outreach structure, and track progress with custom statuses.
- [Asset Service Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_asset_management.htm&release=264&type=5&language=en_US)
    
    Manage assets end-to-end, from inventory and reservations through depreciation and disposal, with real-time visibility and audit-ready traceability at every stage. Close revenue opportunities faster with real-time quote updates that let agents add multiple products and apply discounts in one pass for quicker, more consistent upsell and cross-sell conversions.
- [Channel Revenue Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_channel_revenue_management.htm&release=264&type=5&language=en_US)
    
    Optimize rebate processing with automated accrual and payout management, powered by Data Processing Engine (DPE) on Data 360. Rebate and Accruals Management Advanced now supports more real-world rebate structures out of the box, reduces manual rework when rates or benefits change mid-period, and gives Finance a clear, at-a-glance view of accruals.
- [Criteria-Based Search and Filter](https://help.salesforce.com/s/articleView?id=release-notes.rn_criteria_based_search_and_filter.htm&release=264&type=5&language=en_US)
    
    Faster setup tools, prebuilt templates, seamless Screen Flow integration, bulk selection capabilities, and support for Experience Cloud search actions lets you deploy search experiences quickly and give users an easy way to execute large-scale business actions.
- [Stage Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_stage_management.htm&language=en_US&type=5&release=264)
    
    Run eligible tasks on demand to meet regulatory and customer deadlines or handle work outside the standard process flow.
- [Supplier Engagement](https://help.salesforce.com/s/articleView?id=release-notes.rn_supplier_engagement.htm&release=264&type=5&language=en_US)
    
    Engage your suppliers directly in sustainability reporting with a self-service portal to submit data, complete scorecards, and track spend, emissions, and risk in support of your Scope 3 target-setting goals.

## Manufacturing Release Note Changes by Month

We made these additions and changes to published release notes.

### August 2026

- No changes since the initial publication.