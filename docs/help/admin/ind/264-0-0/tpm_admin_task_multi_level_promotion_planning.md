---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0404e471a56060982507caab698c71661a1ca9258753c34ff3263f505198231
title: Create a Multi-Level Promotion Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_multi_level_promotion_planning.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_multi_level_promotion_planning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ecb4ae80773e4255983fe863fcf76620087c963933c473af98dd388b2c41d48
description: Create promotions at higher levels in the customer hierarchy and push them to customers at lower planning levels at one go.
products:
  - Consumer Goods
release: "264"
---
# Create a Multi-Level Promotion Plan

Create promotions at higher levels in the customer hierarchy and push them to customers at lower planning levels at one go.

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

With Trade Promotion Management, you can:

- Create a promotion for multiple account entities at the same time. For example, the Key Account Manager responsible for Account 1 can plan a promotion for two accounts, Account 1 and Account 2, at the same time. This helps them save time and the effort of entering data multiple times.
- Create a promotion for multiple regions or banners of an account. For example, the Key Account Manager can plan a promotion for two regions or banners, Region A and Region B, at the same time.
- Create a brand promotion for multiple account entities at the same time. For example, a brand manager responsible for Brand A can plan a promotion for all accounts of Account A southeast region that can be executed later by the respective account managers.
- Create a category promotion for multiple account entities at the same time. For example, a category manager responsible for the snacks category can plan a promotion for all accounts of Account A southeast region that can be executed by the respective account managers.

1. Create a pushable promotion anchored to customers at the higher non-planning levels of customer hierarchy.
2. Push the parent promotion to create child promotions for customers at the lower levels in the hierarchy.
3. Review the KPIs of individual child promotions and the aggregated KPI values at the parent promotion level.
4. Adjust the attributes of the parent promotion and sync the adjustments to the child promotions.
    
    Here’s an illustration of the steps:
    
    ![Multi level promotion planning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/tpm_mlpp.png)