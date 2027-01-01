---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a568e77205ac4c8187bb5bebef1906a0f0ade8de289de5ce9df6da115c494c3d
title: What Can You See in an TPM Account Plan?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_account_plan_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_account_plan_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05ab0d3c91b096fed542b123558eb02fd3d8df8f3675fca5be12cb5de5f376b2
description: In a TPM account plan, a KAM can see a consolidated view for the account’s products and related KPIs at the account, product group, and product levels.
products:
  - Consumer Goods
release: "264"
---
# What Can You See in an TPM Account Plan?

In a TPM account plan, a KAM can see a consolidated view for the account’s products and related KPIs at the account, product group, and product levels.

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

## KPIs

Typically, an account plan contains data that a KAM can use as a basis for building the year’s promotional plan. Here are a few KPIs that a KAM typically looks at.

- Planned costs and volume
- Sales forecasts
- Actual volumes and revenues

The most important KPI that a KAM looks at is the base volume. Base volume is the volume of a product that’s sold in a week to a specific customer without any promotional activity. Before the fiscal year begins, a KAM likes to know the base volume of a product to figure out the products that must be included in promotions to achieve the year’s revenue target. The planned sales volume for a product is base volume plus the extra volume estimated to be achieved through promotions (lift volume).

The base volume depends on Long Term Agreements (LTA) with the retailers and historical data. In TPM, base volume can be either consumption-based or shipment-based – so the data either represents the volume purchased by consumers in store or the volume shipped to a retailer. The table in the CG Cloud Processing Services that is referred to in the calculation configuration determines whether consumption-based or shipment-based base volume is considered in the account plan.

## Products

The account plan shows the products in the account's product list. An account’s product list can either be global or time-dependent based on the account’s sales organization settings. A time-dependent list is generated from the products that are included in the product assortment of an account. KAMs can manually add products to the time-dependent lists during account planning. You can define the maximum number of products that a KAM can add in an account product list in the Application Limits custom metadata type record. By default, the limit is set at 1,000.

- **[Download an Account Plan P&L](https://help.salesforce.com/s/articleView?id=ind.tpm_account_plan_export.htm&release=264.0.0&type=5)**  
    Share key performance indicator (KPI) values for individual time periods and the total period of the account plan P&L view across product levels.

#### See Also

- [Create Account-Specific Product Lists](https://help.salesforce.com/s/articleView?id=ind.tpm_task_admin_manage_prod_assortment.htm&release=264.0.0&type=5 "An account-specific product list, either global or time-dependent with up to 1,000 products, limits an account plan or customer business plan to only the products relevant to that account.")