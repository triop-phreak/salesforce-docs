---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37ecc35a1b03d5251ad4d457f8c08ee1ede130d9ae7ed448e6002ccc1758d6b5
title: Automotive
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automotive_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automotive_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33d64668d06fc93f6192eec1e9eb1ecd85c0fe1e1e5c7defc9b2d3d26fe1db5d
description: Manage delinquent accounts through the full collections and repossession lifecycle, and handle non-delinquency repossessions such as lease-end, accident, and impound cases. Speed up claim processing, lower payout risk, and sharpen decision accuracy with the Warranty Claims Adjudication Assistant. Extend Agentforce sales concierge capabilities for natural language sales interactions.
products:
  - Cross Cloud
release: "264"
---
# Automotive

Manage delinquent accounts through the full collections and repossession lifecycle, and handle non-delinquency repossessions such as lease-end, accident, and impound cases. Speed up claim processing, lower payout risk, and sharpen decision accuracy with the Warranty Claims Adjudication Assistant. Extend Agentforce sales concierge capabilities for natural language sales interactions.

- **[Agentforce for Automotive](https://help.salesforce.com/s/articleView?id=release-notes.rn_auto_agentforce_for_automotive.htm&release=264.0.0&type=5)**  
    Build and customize agents for your automotive use cases in the new Agentforce Builder, and help customers buy vehicles on your website with the Sales Concierge Agent. Customers can search for vehicles, get recommendations, and take next steps through natural language interactions.
- **[Managing Automotive Repossession](https://help.salesforce.com/s/articleView?id=release-notes.rn_auto_managing_automotive_repossession.htm&release=264.0.0&type=5)**  
    Manage the full repossession lifecycle across three stages, from pre-repossession assessment through manager approval to active recovery.
- **[Adjudicate Warranty Claims](https://help.salesforce.com/s/articleView?id=release-notes.rn_auto_adjudicate_warranty_claims.htm&release=264.0.0&type=5)**  
    Adjudicate warranty claims submitted by dealers either manually or through an automated process, with unified record views and approval-likelihood predictions.
- **[Set Up Automotive Sales Concierge with a Coding Agent](https://help.salesforce.com/s/articleView?id=release-notes.rn_auto_automotive_sales_concierge_coding_agent.htm&release=264.0.0&type=5)**  
    Get the employee agent ready without walking through each Setup page. The assistant turns on the foundation features, creates and activates the Automotive Sales Concierge agent with its subagent and actions, so you can load data and run the DPE pipeline.
- **[Set Up Inventory Search and Transfer with a Coding Agent](https://help.salesforce.com/s/articleView?id=release-notes.rn_auto_inventory_search_transfer_coding_agent.htm&release=264.0.0&type=5)**  
    Give inventory managers a way to find stock across locations without a multi-page Setup path. The assistant enables the search features, clones and activates the DPE, and places the search component. If related add-ons are licensed in the org, you can also ask for inventory count, replenishment, allocation, or batch tracking.
- **[Set Up Product and Vehicle Search with a Coding Agent](https://help.salesforce.com/s/articleView?id=release-notes.rn_auto_vehicle_search_coding_agent.htm&release=264.0.0&type=5)**  
    Configure criteria-based vehicle search by describing the goal to a coding agent instead of configuring each piece in Setup. Vehicle search needs the feature turned on, a DPE, and a Lightning page before it returns records. The assistant enables Criteria-Based Search and Filter, clones and activates the data pipeline, and creates and places the search configuration. Product inventory search uses the inventory setup. After this setup, load data and run the data pipeline so search returns results.
- **[Set Up Warranty Lifecycle Management with a Coding Agent](https://help.salesforce.com/s/articleView?id=release-notes.rn_auto_warranty_lifecycle_coding_agent.htm&release=264.0.0&type=5)**  
    Describe the warranty foundation you need instead of clicking through Setup. The assistant enables the feature, assigns permissions, and creates code sets and warranty terms. Registering a sold unit, filing a claim, and approving a claim can be separate requests in a new conversation, not part of this foundation setup.
- **[Set Up Automotive Features with a Single Click](https://help.salesforce.com/s/articleView?id=release-notes.rn_auto_set_up_features_single_click.htm&release=264.0.0&type=5)**  
    Install preconfigured solutions for Agentforce Automotive in Salesforce Go. Deploy Connected Vehicle and Auto Finance Service Process configurations with a single click.
- **[New and Changed Objects for Automotive Cloud](https://help.salesforce.com/s/articleView?id=release-notes.rn_auto_new_and_changed_objects.htm&release=264.0.0&type=5)**  
    Do more with the new and changed Automotive Cloud objects.

## New and Enhanced Common Features for Agentforce Automotive

Agentforce Automotive includes access to some features that are available across clouds and products in Industries. Use these features to extend and customize Agentforce Automotive based on your business needs.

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

## Automotive Release Note Changes by Month

We made these additions and changes to published release notes.

### September 2026

- **Metadata API**: [Summarize open claims by field into counts from a flow](https://help.salesforce.com/s/articleView?id=release-notes.rn_api_meta.htm&release=264.0.0&type=5 "Access more metadata through these new and changed metadata types.") (Added the week of September 21, 2026)
- **Metadata API**: [Find service territories near a location from a flow](https://help.salesforce.com/s/articleView?id=release-notes.rn_api_meta.htm&release=264.0.0&type=5 "Access more metadata through these new and changed metadata types.") (Added the week of September 21, 2026)

### August 2026

- No changes since the initial publication.