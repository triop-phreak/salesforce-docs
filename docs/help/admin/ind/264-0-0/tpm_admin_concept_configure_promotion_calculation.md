---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81a0e2506abe082aff8afcd628c65670b84bfbb0e293df1cddeeea6fbc730058
title: Promotion Screen Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_concept_configure_promotion_calculation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_concept_configure_promotion_calculation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4260ebf3d9d1d02ec9977e5a80463e6036ada0b8e0c2c3b9947997b1287bd990
description: To view only the fields you work with, you can configure the Advanced Promotion page.
products:
  - Consumer Goods
release: "264"
---
# Promotion Screen Configuration

To view only the fields you work with, you can configure the Advanced Promotion page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

Use the Product Managers related list to define whether a user or user group is the manager for a product category. The management relation can be defined with respect to a particular customer or for all customers.

For example, Planner A is the product manager for beverages for Kroger Atlanta but isn’t the product manager for snacks for the same customer. At the same time, Planner B can be the product manager for snacks for Kroger Atlanta and Tesco.

When you define a product manager for a product category, and leave the Customer field blank, the product manager is applicable for the product category for all customers for the sales org.

By defining a product manager relation, you can:

- Restrict the customers that are available to a user when creating or deriving a promotion.
- Restrict the product categories that are available to a user when creating or editing a promotion.
- Restrict the customers and the product categories that are available to a user when filtering Trade Calendar and account plan.

The restrictions apply based on the Promotion Access Definition Policy specified in the user’s sales org.

- **[Promotion P&L View Configuration](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_concept_configure_promotion_summary_sheet.htm&release=264.0.0&type=5)**  
    Configure which KPIs and product levels appear in the Promotion P&L view by setting up a KPI set, KPI definitions, sales org calendar settings, and each key account manager's assigned KPI subsets.
- **[Volume Planning Card Configuration](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_concept_configure_volume_planning_card.htm&release=264.0.0&type=5)**  
    Understand the workflow involved in configuring the Volume Planning card (VPC).
- **[Spend Planning Card Configuration](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_concept_configure_spend_planning_card.htm&release=264.0.0&type=5)**  
    Understand the workflow involved in configuring the Spend Planning card (SPC).
- **[Scenario Planning Card Configuration](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_concept_configure_scenario_planning_card.htm&release=264.0.0&type=5)**  
    Learn the workflow involved in configuring the Scenario Planning card.
- **[Promotion Edit Mode](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_plan_the_edit_mode.htm&release=264.0.0&type=5)**  
    Use Edit mode to plan a full promotion without having to stop and save every few minutes.