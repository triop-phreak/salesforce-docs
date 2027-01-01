---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85b8f10d6951c199ffe77bd09af13a1a9a986205b6d11aa38248e6284f5c1976
title: Revenue Insights Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/revenue_insights_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.revenue_insights_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a261c5f5dbfb6b67ff40167c58b4a5a3f5e536ff1cbab3b8e0659131675a5084
description: When you set up Revenue Insights, specific assets are included. To modify dashboards, you can modify these assets. It’s a good idea to understand the datasets and recipes that are used to populate your dashboards.
products:
  - Sales Cloud
release: "264"
---
# Revenue Insights Assets

When you set up Revenue Insights, specific assets are included. To modify dashboards, you can modify these assets. It’s a good idea to understand the datasets and recipes that are used to populate your dashboards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales and Government Cloud Plus for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Resources

The app assets are listed under Resources on the Setup page for your app after successful installation. These include Einstein Studio models and CRM Analytics dashboards, components, recipes, and datasets. When you select an asset, it opens in its respective tool for detailed inspection.

![The Resources tab on the Revenue Insights app management tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/sales_pipe_visibility/images/revenue_intelligence/Rev_Insights_setup_resources.png)

## Datasets

Revenue Insights creates the following datasets.

     
| Dataset Name | Contents | Source | Used by | Security Predicate | Special Requirements |
| --- | --- | --- | --- | --- | --- |
| Activity | Data about events and tasks. | Salesforce object -> Recipe | All dashboards | Owner.Roles.Roles' == "$User.UserRoleId" || 'OwnerId' == "$User.Id" || 'Opp.Account.OwnerId' == "$User.Id" || 'Opp.OwnerId' == "$User.Id" | None. |
| Account | Data about accounts. Includes accounts without opportunities. | Salesforce object -> Recipe | Not referenced in dashboards | 'Owner.Roles.Roles' == "$User.UserRoleId" || 'OwnerId' == "$User.Id" | None. |
| Forecast | Data about forecasts and forecast adjustments. | Salesforce object -> Recipe | All dashboards | 'User.Roles.Roles' == "$User.UserRoleId" || 'User.Id' == "$User.Id" | Forecasting must be enabled to generate this dataset. |
| Forecasting Quota | Data about forecasting quotas. | Salesforce object -> Recipe | All dashboards | 'Quota.Roles.Roles' == "$User.UserRoleId" || 'Quota.Id' == "$User.Id" | Forecasting must be enabled to generate this dataset. |
| Opportunity | Data about accounts, opportunities, and users. | Salesforce object -> Recipe | Not referenced in dashboards | 'Owner.Roles.Roles' == "$User.UserRoleId" || 'OwnerId' == "$User.Id" || 'Account.OwnerId' == "$User.Id" | None. |
| Opportunity Splits | Data about Opportunities broken out by split percentage by owner. | Salesforce object -> Recipe | All dashboards | 'Opportunity.Owner.Roles.Roles' == "$User.UserRoleId" || 'Opportunity.OwnerId' == "$User.Id" || 'Opportunity.Account.OwnerId' == "$User.Id" | None. |
| OpportunityHistory | Data about historical information for opportunities. | Salesforce object -> Recipe | All dashboards | 'Opp.Owner.Roles.Roles' == "$User.UserRoleId" || 'Opp.OwnerId' == "$User.Id" || 'Opp.Account.OwnerId' == "$User.Id" | None. |
| Opportunity RevInsights | Opportunity data with calculated fields and joins used in the Revenue Insights app. | Salesforce object -> Recipe | All dashboards | 'Owner.Roles.Roles' == "$User.UserRoleId" || 'OwnerId' == "$User.Id" || 'Account.OwnerId' == "$User.Id" | None. |
| OpptyProduct | Data about products with opportunities and accounts. | Salesforce object -> Recipe | All dashboards | 'Opportunity.Owner.Roles.Roles' == "$User.UserRoleId" || 'Opportunity.OwnerId' == "$User.Id" || 'Opportunity.Account.OwnerId' == "$User.Id" | None. |
| Product | List of all products. | Salesforce object -> Recipe | Not referenced in dashboards | None. | None. |
| Territory 2 | Data about territory forecasts and forecast adjustments. | Salesforce object -> Recipe | All dashboards | See note about security predicates for territory hierarchy. | None. |
| User | Provides details about all users in an org. | Salesforce object -> Recipe | Not referenced in dashboards | 'Role. Roles' == "$User.UserRoleId" || 'Id' == "$User.Id" | None. |
| User Role | Basic data about user roles. | Salesforce object -> Recipe | All dashboards | 'Roles. Roles' == "$User.UserRoleId" || 'Id' == "$User.Id" | None. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_note.png)

Note If you use a territory hierarchy, the following security predicate is appended to the datasets' existing predicates: 'Territory2.Users.Level1.UserId' == "$User.Id" || 'Territory2.Users.Level2.UserId' == "$User.Id" || 'Territory2.Users.Level3.UserId' == "$User.Id" || 'Territory2.Users.Level4.UserId' == "$User.Id" || 'Territory2.Users.Level5.UserId' == "$User.Id" || 'Territory2.Users.Level6.UserId' == "$User.Id" || 'Territory2.Users.Level7.UserId' == "$User.Id" || 'Territory2.Users.Level8.UserId' == "$User.Id" || 'Territory2.Users.Level9.UserId' == "$User.Id" || 'Territory2.Users.Level10.UserId' == "$User.Id"

## Recipes Used in Revenue Insights

The following recipes are used in Revenue Insights:

 
| Recipe Name | Description |
| --- | --- |
| Revenue Insights User Recipe | This recipe pulls in User Role information and creates multivalue fields for role hierarchy and forecast hierarchy. |
| Revenue Insights Opportunity Recipe | This recipe pulls in Opportunity, Account, Oppty Line item, Opportunity History, Product, and Pricebook Entry datasets and augments user and account information onto the Opportunity dataset. |
| Revenue Insights Activity Recipe | This recipe pulls in Task and Event datasets and joins them into a single dataset called Activities. It also augments User Account and Opportunity information onto Activity. |
| Revenue Insights Main | This recipe pulls in ForecastingItem and Forecastingquota (if Forecasting is enabled) datasets. It adds some app-specific fields and joins to the Opportunity dataset to be used by the Revenue Insights app. |
| Territory Recipe | This recipe pulls in Territory2 information and creates multivalue fields for territory hierarchy. |