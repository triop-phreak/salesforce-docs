---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efa6df7da7e7441aa951dea1edbe880180871f8b82c42a11d6b0db26b3fb3fed
title: Fund Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_fund_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_fund_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ef8d0431d7859a69135eada7eb83107418c1d7004c881bf45b2fd908943957e
description: A fund can either be allocated for a customer or for a customer-product combination.
products:
  - Consumer Goods
release: "264"
---
# Fund Types

A fund can either be allocated for a customer or for a customer-product combination.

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

Based on whether a fund is allocated to a customer or a customer-product combination, set up three basic fund types.

- Customer Funds: To fund promotions for specific accounts, KAMs use either account development funds or market development funds. Customer funds always have one customer anchor and no product anchor.
- Customer Category Funds: To fund activities related to a customer and a specific product category, such as beverages or snacks. You can’t add a brand to a category fund.
- Customer Brand Funds: To fund activities that are related to a customer and a specific brand.

Within these basic fund types, you can create multiple fund types. For example, you can associate a customer fund (account development fund or market development fund) with the customer and a product-level (category or brand).