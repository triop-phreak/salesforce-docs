---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 189d8a494df926a5e1bcdb8f158b8137427f6a5240de2b6b16bde1ea5345d6c9
title: Customer Insights Datasets, Recipes, and Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_template_cust_insights_datasets_recipes_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_template_cust_insights_datasets_recipes_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6271f70aa7c9840c3d7cfaf28d5c83712a109c83732e13b24964fdea8c20719
description: The Customer Insights template creates datasets, recipes, and dashboards to help you understand customer insights.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Customer Insights Datasets, Recipes, and Dashboards

The Customer Insights template creates datasets, recipes, and dashboards to help you understand customer insights.

## Datasets

The Customer Insights app uses these datasets.

   
| Dataset | Contents | Used By | DeFAULT Security Predicate (On Auto-installation) |
| --- | --- | --- | --- |
| Activity | Data about events and tasks | Sales Performance, Account Embedded, Opportunity Embedded | 'Owner.Role.Roles' == "$User.UserRoleId" || 'OwnerId' == "$User.Id" \* |
| Accounts | Data about accounts, including accounts without opportunities | Sales Performance, Case Embedded | 'Owner.Role.Roles' == "$User.UserRoleId" || 'OwnerId' == "$User.Id" \* |
| Opportunity | Data about accounts, opportunities, and users | Sales Performance, Service Performance, Account Embedded, Opportunity Embedded, Case Embedded | 'Owner.Role.Roles' == "$User.UserRoleId" || 'OwnerId' == "$User.Id" \* |
| OpptyProduct | Data about products with opportunities and accounts | Sales Performance | 'Opportunity.Owner.Roles.Roles' == "$User.UserRoleId" || 'Opportunity.OwnerId' == "$User.Id" \* |
| Opportunity History | Data about historical opportunity records | Sales Performance, Opportunity Embedded | 'Opp.Owner.Roles.Roles' == "$User.UserRoleId" || 'Opp.OwnerId' == "$User.Id" |
| Case | Shows the open case workload to help you prioritize items, investigate problematic cases, and view escalations and SLA compliance | Sales Performance, Service Performance, Account Embedded, Case Embedded, Opportunity Embedded | — |
| Case History | Data about historical case records | Case Embedded | — |
| Lead | Salesforce lead data, including converted leads connected to accounts and opportunities | Sales Performance | 'Owner.Role.Roles' == "$User.UserRoleId" || 'OwnerId' == "$User.Id" \*\*\* |
| User | Details about all users in an org | Lead Recipe, Case Recipe, Activity Recipe, Opportunity Recipe | — |
| User Role | Details about user roles in an org | Opportunity Recipe | — |
| Product | Data about the products in your org | Sales Performance, Opportunity Recipe | — |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note \* If you use role hierarchy, the role syntax is used. Otherwise, owner syntax is used.

## Recipes Used in Customer Insights

The Customer Insights app uses these recipes.

- Customer\_Insights\_user\_role\_hierarchy—This recipe pulls in the User and User Role datasets and then creates multivalue fields for role hierarchy.
- Customer\_Insights\_insights\_opportunity—This recipe pulls in the Opportunity, Account, Oppty Line Item, OpportunityHistory, Product, and PricebookEntry datasets and adds columns for user and account information onto opportunity.
- Insights\_insights\_activity—This recipe pulls in the Task and Event datasets and joins them into one dataset called Activities. It also adds columns for User Account and Opportunity information onto Activity.
- Customer\_Insights\_insights\_case—This recipe pulls in the Case dataset and joins it with the CaseHistory, Account, Contact, and User datasets.

## Customer Insights Dashboards

The Customer Insights app has ready-to-deploy dashboards, dashboards designed for embedding, and dashboards with component galleries that you use to build dashboards. The components contain dashboard-specific charts, tables, filters, and text. See [Create and Reuse Dashboard Components](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_components_create.htm&release=264.0.0&type=5 "Use dashboard components to manage and reuse groups of charts, tables, filters, text, and more in multiple dashboards.").

The dashboards use minimal SAQL and interactions (bindings) to make them easy to customize. In addition, the dashboards incorporate design and usability best practices.

- Account Embedded—A ready-to-deploy dashboard that includes details about account activities, opportunities, cases, and sales. It’s designed to embed in the Accounts page layout using Lightning App Builder.
- Case Embedded—A ready-to-deploy dashboard that includes escalated cases, closed cases, customer tenure, customer sentiment, average case duration, and distribution of case escalations. It’s designed to embed in the Service Console page layout using Lightning App Builder.
- Gallery - Activity Components—Use the components to build a custom activity dashboard.
- Gallery - Case Components—Use the components to build a custom case dashboard.
- Gallery - Lead Components: —Use the components to build a custom lead dashboard.
- Gallery - Opportunity Components—Use the components to build a custom opportunity dashboard.
- Gallery - Product Components—Use the components to build a custom product dashboard.
- Opportunity Embedded—A ready-to-deploy dashboard that includes opportunity probability, the deal age, and the current stage. It’s designed to embed in the Opportunity page layout using Lightning App Builder.
- Sales Performance—A ready-to-deploy dashboard that shows how your sales are trending.
- Service Performance—A ready-to-deploy dashboard that includes the most commonly requested service metrics. You can track cases, escalations, backlogs, volume, and agents.