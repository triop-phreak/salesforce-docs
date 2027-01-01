---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbe03243a8e10bddf33ad00ac528fbd57b9ebc2d14c650d7e5bcdd87d1c9b746
title: Condition Search on Customer and Product Hierarchies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_condition_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_condition_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8143b1c6325283c5a93d038fd0f67934ccfc9477ec740551b6573c0202c4ae17
description: Conditions represent information that you maintain for the price of products or discounts offered to customers.
products:
  - Consumer Goods
release: "264"
---
# Condition Search on Customer and Product Hierarchies

Conditions represent information that you maintain for the price of products or discounts offered to customers.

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

Condition search groups and condition search rules search the customer hierarchy or product hierarchy to determine conditions. Based on the search strategy, the system applies relevant conditions to account plan or promotion. The system saves conditions for different combinations of products, customers, measure codes, and time frames.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note The system can perform a condition search for up to 10 levels of customer and product hierarchies. Define the limits in the Max Hierarchy Account Search Level and Max Hierarchy Search Level fields.

The key benefits of the condition search feature are:

- Reduced maintenance efforts for a project.
- Improved efficiencies in condition management, which reduces the database costs.
- Increased ability to address common market requirements regarding on-invoice and off-invoice conditions.

Learn more about setting up and using condition search in these topics:

- **[Create a Condition Search Group](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_condition_search_groups.htm&release=264.0.0&type=5)**  
    Use condition search groups to group a set of condition search rules.
- **[Create a Condition Search Rule](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_condition_search_rules.htm&release=264.0.0&type=5)**  
    Use condition search rules to define the parameters for a condition type and defines the logic of condition search.
- **[Condition Search Algorithms](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_condition_search_algorithm.htm&release=264.0.0&type=5)**  
    Trade Promotion Management uses condition search rules within a condition search group to determine conditions. The system uses different combinations of products, customers, and measure codes to determine and apply relevant conditions to account plan or promotions for the required time frame.
- **[Distribution of Lump Sum Conditions](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_distribution_lumpsum_conditions.htm&release=264.0.0&type=5)**  
    Lump sum conditions distribute a fixed value across the days in their timeframe using a per-day share, so overlapping conditions can be combined into subperiod values for a promotion.
- **[Conditions](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_conditions.htm&release=264.0.0&type=5)**  
    Conditions store details about the price of products.