---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ea4e0f3d91bf3257be0f4a819befc81a454ffd2027b1f12f4ef04b31083c146
title: Groups and Households in Financial Services Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_groups_households_pkg_standard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_groups_households_pkg_standard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ba4f280c5014fce1907e39a20c829f526f69c0e8953b535e4ab3f84746323cc
description: Groups offer you the flexibility to organize your customers, providing insights into their financial circles, household structures, and professional connections. A group can also help you to categorize customers in other contexts. For example, categorize customers based on services provided, top customers, home buyers, and more.
products:
  - Financial Services
release: "264"
---
# Groups and Households in Financial Services Cloud

Groups offer you the flexibility to organize your customers, providing insights into their financial circles, household structures, and professional connections. A group can also help you to categorize customers in other contexts. For example, categorize customers based on services provided, top customers, home buyers, and more.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>,&nbsp;<strong>Enterprise</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions where <span>Financial Services Cloud</span> is enabled</td></tr></tbody></table>

The Groups and Households feature is available to you in both the Financial Services Cloud managed package and as a standard feature in your org without installing the managed package. Review these essential details about these features here:

  
| Groups and Households (Managed Package) | Groups and Households | Households for Agentic Advisor |
| --- | --- | --- |
| Supports only the managed package data model. | Supports only the standard data model. | Supports both the standard and managed package data models. |
| A household represents an account of the Household record type. For more information, see [Groups and Households (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_work_with_groups.htm&language=en_US). | A household represents a combination of Account and Party Relationship Group object records. For more information, see [Groups and Households](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_groups_and_households.htm&release=264.0.0&type=5 "Create and define groups such as households, connect individuals and organizations, and track their relationships without installing the Financial Services Cloud managed package. Guided flows manage groups, members, and relationships."). | Account is the primary object that represents the household. For more information, see [Households for Agentic Advisor](https://help.salesforce.com/s/articleView?id=ind.fsc_households.htm&language=en_US). However, you can configure the Party Relationship Group fields to store additional household information. |
| Auto populates inverse relationship records at runtime. | Doesn’t auto populate inverse relationship records. | Automatically creates inverse relationship records when configuring roles and relationships during setup. |
| Creates indirect associations between business accounts and households via associated members. | Creates direct associations between related business accounts and groups. | Extends the current behavior of both data models. For example, households in the managed package create indirect associations between business accounts through associated members, and households that use the standard data model create direct associations between related business accounts and groups. |
| Visualize households by using the Relationship Map component or prebuilt ARC graphs. | Visualize households by using prebuilt ARC graphs, or create and customize ARC graphs to meet your business needs. | Visualize households by using prebuilt ARC graphs, or create and customize ARC graphs to meet your business needs. |
| Creating a household is a manual, time-consuming process that requires many clicks and the completion of several prerequisite setup tasks. | Creating a household is a manual, time-consuming process that requires many clicks and the completion of several prerequisite setup tasks. | Uses a streamlined, configuration-driven setup on a single page that includes prerequisite setup tasks. The household configuration dynamically renders the creation screens at runtime, determining the exact fields users see when creating a primary member and household account. After creating the household, add other members, related accounts, and contacts using the prebuilt ARC graph on the household record page. For more information, see [Prebuilt ARC Graphs.](https://help.salesforce.com/s/articleView?id=ind.fsc_households_arc_graphs.htm&language=en_US) |
| To create a household, click New on the Accounts list view, and then select the Household record type. | To create a household, click New Group on the Accounts or Party Relationship Groups list view. | To create a household, click New Household on the Accounts list view. The system dynamically renders the creation screens based on your household configuration. |
|   |   |   |