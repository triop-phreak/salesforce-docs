---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3892738abf110d9d012db861f91c3fa210828f306de899a36cf71a8c176adff7
title: Business Rules Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/business_rules_engine.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.business_rules_engine.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91687b10ce93cb9d5e10d052c78a6526d50711c9973a297403e19b7513daa1ec
description: Simplify determining eligibility or qualification and automate complex decision-making to find solutions faster using Business Rules Engine. The key components of Business Rules Engine are expression sets and lookup tables. Decision matrices and decision tables together constitute lookup tables.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Business Rules Engine

Simplify determining eligibility or qualification and automate complex decision-making to find solutions faster using Business Rules Engine. The key components of Business Rules Engine are expression sets and lookup tables. Decision matrices and decision tables together constitute lookup tables.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

Use a Business Rules Engine component or a combination of components to design business rules to provide automated business solutions in a workflow created using any tool. Business Rules Engine is a suite of services, components, and objects that can be used to create business rules that perform complex lookups and calculations.

![alt="integration of Business Rules Engine components and workflows.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/Flowchart_BusinessRulesEngineWorkflow_041422_zh.png)

Business Rules Engine components are available as part of Flows and Omnistudio. Also, you can use Connect APIs to integrate Business Rules Engine with any workflow created using custom or third-party tools. The workflow that you use to gather inputs passes the inputs to Business Rules Engine, which then returns the outcome to the workflow that called the Business Rules Engine component.

## How Business Rules Engine Components Integrate with Workflow Tools

Here's how the components in Business Rules Engine integrate and interact with workflows that are created using various tools and processes.

 
| Workflow Tool or Process | Business Rules Engine Integration |
| --- | --- |
| Flow | Expression sets, decision matrices, and decision tables, which are components of Business Rules Engine, are available as actions in Flow. Invoke decision matrices and decision tables as part of an expression set that you invoke in a flow, or independently in flows. |
| Omnistudio | Expression sets and decision matrices are available as actions in Omnistudio. If Business Rules Engine is available for your cloud and you also have Omnistudio enabled, you can call Expression Set Action and Decision Matrix Action from Integration Procedures and OmniScripts. |
| Custom or third-party tools | Use the Connect APIs in Business Rules Engine to invoke expression sets and lookup tables in workflows that you create in custom or third-party tools. |

- **[Get Started with Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.get_started_with_business_rules_engine.htm&release=264.0.0&type=5)**  
    Business Rules Engine lets you build powerful, scalable lookups and calculations to automate complex decisions. Rules created with Business Rule Engine are easy to maintain, and integrate directly with Flow, Omnistudio, and third-party workflow tools using connect APIs.
- **[Learn and Explore](https://help.salesforce.com/s/articleView?id=ind.bre_learn_explore.htm&release=264.0.0&type=5)**  
    Learn how Business Rules Engine can help your business and customers. Understand its core functionality, create a trial org, and learn how to get started.
- **[Plan and Prepare for Your Business Rules Engine Implementation](https://help.salesforce.com/s/articleView?id=ind.bre_plan_and_prepare.htm&release=264.0.0&type=5)**  
    Explore some key concepts and considerations before you implement Business Rules Engine in your org.
- **[Business Rules Engine Setup](https://help.salesforce.com/s/articleView?id=ind.set_up_business_rules_engine.htm&release=264.0.0&type=5)**  
    Configure your users to use Business Rules Engine and assign permission sets so that the users can access expression sets and lookup tables.
- **[Decision Matrices](https://help.salesforce.com/s/articleView?id=ind.decision_matrices.htm&release=264.0.0&type=5)**  
    A decision matrix matches input values to a table row and returns the row's output values. Expression sets and various digital procedures can call decision matrices. Decision matrices accept JSON input from, and return JSON output to the digital processes that call the matrices. Decision matrices are useful for implementing complex rules in a systematic, readable manner.
- **[Decision Tables for Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.decision_tables.htm&release=264.0.0&type=5)**  
    Decision tables are complex lookup tables that read business rules with multiple inputs, and return multiple outputs for records in your Salesforce org, or for the values that you specify. Rules are records in a standard object, custom object, or a custom metadata type.
- **[Expression Sets](https://help.salesforce.com/s/articleView?id=ind.expression_sets.htm&release=264.0.0&type=5)**  
    Expression sets—the calculation engine of business rules—consist of a series of steps connected in a logical flow built from variables, constants, conditions, calculations, lookups, and aggregations. Expression sets accept JSON input from and return JSON output to the digital processes that call the sets.
- **[Decision Explainer](https://help.salesforce.com/s/articleView?id=ind.concept_decision_explainer.htm&release=264.0.0&type=5)**  
    Decision Explainer is a service that provides insights into why a business rule generated a specific result.
- **[Business Rules Engine Integrations](https://help.salesforce.com/s/articleView?id=ind.business_rules_engine_integrations.htm&release=264.0.0&type=5)**  
    Expression sets and lookup tables—the Business Rules Engine components—can be called from Flow and Omnistudio. You can also use Business Rules Engine Business APIs to call these components from workflows that are created by using third-party tools.
- **[Calculation Matrix and Procedure Migration to Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.migrating_calc_matrix_calc_procd.htm&release=264.0.0&type=5)**  
    To use calculation procedures and calculation matrices from Omnistudio as Business Rules Engine components, migrate these Omnistudio components as expression sets and decision matrices.
- **[Business Rules Engine Use Cases](https://help.salesforce.com/s/articleView?id=ind.bre_usecase_scenarios.htm&release=264.0.0&type=5)**  
    Explore various use cases that shows how Business Rules Engine is used across different clouds.
- **[Business Rules Engine Default Limits](https://help.salesforce.com/s/articleView?id=ind.business_rules_engine_default_limits.htm&release=264.0.0&type=5)**  
    Review the default limits for Business Rules Engine components and their usage. To raise any default limits, contact Salesforce Customer Support.