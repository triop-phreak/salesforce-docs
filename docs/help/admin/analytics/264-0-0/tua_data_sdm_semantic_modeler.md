---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9d6b33783d1fcc3ae9762ac044573f287d08f10ea6c55854e3da107fc92f91a
title: Create and Refine Semantic Models with Semantic Modeling (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_sdm_semantic_modeler.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_semantic_modeler.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16616eaf9788fd86c542ca4aa160487a1eb817e8ac6c40deed275fce85c47590
description: Build and fine-tune semantic models faster by describing your analytic goals directly to Semantic Modeling in your workspace. It translates your natural language requirements into fully mapped semantic models and helps refine existing ones. The tool automatically scans your active workspaces to find relevant data objects, create relationships, and generates calculated field formulas. This accelerates your time to insights and removes traditional friction, helping both experienced modelers and less expert users build and refine semantic models without manual configuration. Plus, you can review and adjust all selected data objects and formulas before generating the semantic model.
products:
  - Tableau Next
release: "264"
---
# Create and Refine Semantic Models with Semantic Modeling (Beta)

Build and fine-tune semantic models faster by describing your analytic goals directly to Semantic Modeling in your workspace. It translates your natural language requirements into fully mapped semantic models and helps refine existing ones. The tool automatically scans your active workspaces to find relevant data objects, create relationships, and generates calculated field formulas. This accelerates your time to insights and removes traditional friction, helping both experienced modelers and less expert users build and refine semantic models without manual configuration. Plus, you can review and adjust all selected data objects and formulas before generating the semantic model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note We're gradually renaming select Data Pro terms to Semantic Modeling, starting July '26. Until that's complete, expect a mix of old and new terms in our documentation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note

Semantic Modeling is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Semantic Modeling streamlines your workflow by providing:

- **A Strong Head Start:** Automatically creates a new semantic model with the data objects, relationships, and calculated fields from your descriptions. This eliminates the need to build models manually from scratch, empowering less-experienced users while allowing experts to focus on advanced customizations.
- **Faster Time to Insights:** Shorten your model creation cycles by leveraging existing data objects to quickly set up active, analytics-ready environments with minimal overhead.
- **Simplified Ongoing Changes:** Allows you to easily adapt, update, or refine your existing semantic layer through natural conversation as your business requirements change, while ensuring all modifications remain governed.

## System Limits and Scope

- **Supported Elements:** In this release, the natural language capability allows you to describe your analytic goals and business logic to generate a model framework. You can manually modify the selected and unselected data objects presented by the tool. The corresponding relationships and calculated fields are then added automatically by the system to deliver the final model, which is saved directly to your semantic models list.
- **100-Table Recommendation Scan Limit:** The automated recommendation engine scans up to 100 tables across all of the user's workspace to identify matching data objects.
- **Asynchronous Background Processing:** Because data object generation processes quietly in a separate tab, your main workspace remains accessible. You can safely continue working on other active tasks while Semantic Modeling builds your semantic model.
- **Out of Scope:** Advanced components including metrics, groups, logical views, and Model Context Protocol (MCP) server links are not supported in this version and will be added in future versions.

## Tips for Describing Your Analytical Goals

Follow these guidelines when using natural language to build or update your models:

- **Be Explicit and Detailed:** The more specific your description, the less the agent needs to guess. Include details about your business context, key metrics, and data relationships. For example: Instead of "create a sales model" say "create a sales model tracking quarterly revenue by product family and region".
- **Specify Your Analytic Goals Clearly:** State exactly what you want to track or evaluate. For example: Use explicit phrases like "track store performance analysis" or "quarterly revenue data".
- **Identify Your Business Logic:** If you need specific metrics computed, state the business intent directly so the system can draft the formula. For example: "Add a calculated field for Average Sales per product family).
- **Explicitly Name Target Objects When Expanding Models:** When refining an existing framework, list the new data objects you want to bring in to ensure the discovery engine flags them. For example: "Include the Case and Contact objects".

- **[Set Up Semantic Modeling (Beta)](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_semantic_modeler_setup.htm&release=264.0.0&type=5)**  
    Enable your users to build and refine semantic models through natural language by deploying Semantic Modeling. This setup extends your existing Semantic Modeling configuration with specialized capabilities for semantic modeling.
- **[Create a Semantic Model with Semantic Modeler (Beta)](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_semantic_modeler_create.htm&release=264.0.0&type=5)**  
    To create a semantic model, simply describe your analytic goals and business logic in natural language to the Semantic Modeler.
- **[Refine an Existing Semantic Model with Semantic Modeling (Beta)](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_semantic_modeler_refine.htm&release=264.0.0&type=5)**  
    To refine an existing semantic model, simply describe the changes you need in natural language to Semantic Modeling within the model builder. Whether you’re adding calculated fields, including new data objects, or updating relationships, Semantic Modeling helps you make these modifications through natural conversation.