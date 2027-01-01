---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e259284d0dc78a88ddf234a4df2988eeaadaa2f6fc878bca1b618ee752759b90
title: Create a Promotion Tactic Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_rtr_concept_creating_promo_tactic_repo.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_creating_promo_tactic_repo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce57f041d8b0711a3a62fb3ad5ce0d06914e70daf02d9b2155136a0dcafb9d02
description: Create a report that combines promotion and tactic KPIs with promotion and tactic attributes, so you can compare actual and planned costs and identify underperforming tactics to adjust.
products:
  - Consumer Goods
release: "264"
---
# Create a Promotion Tactic Report

Create a report that combines promotion and tactic KPIs with promotion and tactic attributes, so you can compare actual and planned costs and identify underperforming tactics to adjust.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55144e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55144e66 ">To create a promotion-tactic report:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55144e66 ">CGCloud Real-Time Reporting Admin</td>

          </tr>
        </tbody>
      </table>

To control, adapt, and refine underperforming tactics, create a report with KPIs that are stored at the promotion or tactic level together with the promotion and tactic attributes.

Use the analysis to compare the actual and planned costs of promotion and tactics, and their contribution towards volume and profit.

1. Define a datasource.
    
    The Promotion Tactic report uses PromotionTacticMeasures.
    
    Snippet for defining datasource:
    
    ```
    
    "datasources": [
    {"
    name": "PromotionTacticMeasures"
    } ],
    ```
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note The KPIs can be retrieved only for total time.
2. To show and aggregate data at the tactic-product level, expand the attributes list of the tactic dimension.
    
    Tactic attributes are shown but you can’t filter the report by using those. You can add KPIs at the summary level as a scorecard as well as combine data at the promotion-product level without any tactic reference. At the promotion level, values aggregated from tactic-product level and promotion-product level are shown together.
3. Adapt the list of measures to include relevant KPIs.
    
    These measures can be retrieved from the promotion or tactic level.
4. Define UIMapping.
    
    To aggregate a promotion tactic KPI first by product hierarchy and then by promotion level, use the rowtype filter to filter out the aggregation rows for product hierarchy in the UI.
    
    Snippet for defining rowtype filters:
    
    ```
    
    "rowtypefilter": [
    0,
    1,
    2,
    3,
    4,
    5,
    6,
    "0-P",
    "1-P",
    "2-P"
    ],
    ```

#### See Also

- [Configure a Real-Time Report](https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_configure_rtr.htm&release=264.0.0&type=5 "Configure a real-time report by defining KPIs, report dimensions, and metadata, then build a Lightning page to display or embed it.")