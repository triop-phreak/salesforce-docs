---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13f2b1ed083566119d62201ca1dc491cd97001ceed86cba5ad3519507e90f05c
title: Considerations for Choosing a Salesforce Org Strategy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_sales_org_strategy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_sales_org_strategy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74af3be87b13d0ee587bf1fe943387b220f11329dfb1fac701135fb14e9d5e82
description: You have three strategies to choose from when you set up Salesforce orgs with Trade Promotion Management (TPM).
products:
  - Consumer Goods
release: "264"
---
# Considerations for Choosing a Salesforce Org Strategy

You have three strategies to choose from when you set up Salesforce orgs with Trade Promotion Management (TPM).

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

## Single Salesforce Org

If you want centralized control and consistent business processes across your entire organization, this strategy is right for you. It works well for companies that don't operate globally and can manage their workflows in one Salesforce org. But if your business operates across multiple markets, you might run into some challenges. Managing unique regional processes, regulations, and customer needs in a single Salesforce org can increase complexity, compliance risks, and the chance of exceeding Salesforce org limits..

## Dedicated Salesforce Org for Each Region

This strategy allows you to tailor your operations to each region while maintaining global standards. Salesforce recommends this strategy for most businesses because of these factors:

- Simplified business process management: Set up each regional Salesforce org to align with the specific business processes of that market. If your product and customer hierarchies differ significantly between regions, you can manage your templates without complex customizations.
- Better regulatory compliance: It's easier for regional Salesforce orgs to comply with local regulations. You can configure Salesforce orgs to meet specific data privacy and retention requirements of each region.
- Data volume and batch processing: Regional Salesforce orgs facilitate shorter and more manageable processing times.
- Better concurrency and user load: Multiple regional Salesforce orgs can help manage user concurrency better. The risk of exceeding system-wide limits is reduced and this leads to a better user experience.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example North America (NA), Europe (EU), and Asia-Pacific (APAC) can each have their own sales organization (for example, Org 0001 for NA, Org 0002 for EU, and Org 0003 for APAC).

## Dedicated Salesforce Org for Each Country

This approach is ideal for businesses that need a lot of control at the country level, especially if there are major differences in products, services, or strategies between countries. Each country can have its own setup, and this gives you the flexibility to meet the unique needs of each market.

- **[Example of a Multi-Market Setup in a Single Salesforce Org](https://help.salesforce.com/s/articleView?id=ind.tpm_sales_org_strategy_example.htm&release=264.0.0&type=5)**  
    See how Northern Trail Outfitters uses sales organizations and promotion templates, instead of separate Salesforce orgs, to manage its U.S. and Canada markets.