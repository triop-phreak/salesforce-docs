---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 014520415ab6e38736b048e5ff6ef77bdbf8218080017b70ca9b75fca89bfbe2
title: Create a Promotion Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_rtr_concept_creating_promo_rep.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_creating_promo_rep.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27becdb1eb031e404ed72857bad1e24008a56d343082706c89ce3a24531e76d7
description: To review the revenue or profit for a single promotion, create a promotion report. The promotion report shows detailed information and several aggregated total values in the scorecard.
products:
  - Consumer Goods
release: "264"
---
# Create a Promotion Report

To review the revenue or profit for a single promotion, create a promotion report. The promotion report shows detailed information and several aggregated total values in the scorecard.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58575e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58575e66 ">To create a promotion report:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58575e66 ">CGCloud Real-Time Reporting Admin</td>

          </tr>
        </tbody>
      </table>

1. Change the datasource.
    
    To show reporting KPIs at the promotion level, use PromotionMeasures. This datasource reads measures that are stored at the promotion level and with time granularity as the total.
    
    Snippet to add datasource:
    
    ```
    
    "datasources": [
    {"
    name": "PromotionMeasures"
    }
    ```
2. Use the promotion dimension.
    
    In a promotion report, show some promotion attributes, such as slogan and dates, together with promotion measures. Attributes added in the promotion dimension can be shown in a report.
    
    Snippet for promotion dimension:
    
    ```
    
    "promotiondimension": [
    {"
    name": "phase",
    "label": "Phase"
    },
    {"
    name": "datefrom",
    "datatype": "datetime",
    "label": "Date From"
    },
    {"
    name": "datethru",
    "datatype": "datetime",
    "label": "Date Thru"
    },
    {"
    name": "instoredatefrom",
    "datatype": "datetime",
    "label": "In Store From",
    "sort": 1
    },
    {"
    name": "instoredatethru",
    "datatype": "datetime",
    "label": "In Store Thru"
    },
    {"
    name": "type",
    "label": "Promotion Type"
    },
    {"
    name": "slogan",
    "label": "Promotion Slogan"
    } ],
    ```
3. Maintain KPI dimensions.
    
    Snippet to add promotion KPIs within your promotion report, and to maintain KPI dimension.
    
    ```
    
    "kpidimension": [
    {"
    measures": [
    {"
    name": "ProPlanTotalVolume",
    "label": "Planned Volume"
    },
    {"
    name": "ProPlanTotalManuRevenue",
    "label": "Planned Revenue"
    },
    {"
    name": "ProPlanManuProfit",
    "label": "Planned Profit"
    },
    {"
    name": "ProLETotalVolume",
    "label": "LE Volume"
    },
    {"
    name": "ProLETotalManuRevenue",
    "label": "LE Revenue"
    },
    {"
    name": "ProLETotalManuProfit",
    "label": "LE Profit"
    },
    {"
    name": "ProRetailerPromoRevenue",
    "label": "Retailer Revenue"
    },
    {"
    name": "ProRetailerPromoMargin",
    "label": "Retailer Margin"
    } ],
    "name": "Plan",
    "type": "filter"
    },
    {"
    measures": [
    {"
    name": "ProPlanTotalVolume",
    "label": "Planned Volume"
    },
    {"
    name": "ProPlanTotalManuRevenue",
    "label": "Planned Revenue"
    },
    {"
    name": "ProPlanManuProfit",
    "label": "Planned Profit"
    },
    {"
    name": "ProLETotalVolume",
    "label": "LE Volume"
    },
    {"
    name": "ProLETotalManuRevenue",
    "label": "LE Revenue"
    },
    {"
    name": "ProLETotalManuProfit",
    "label": "LE Profit"
    } ],
    "name": "ScoreCard",
    "type": "scorecard"
    }
    ```
4. Change the Account report scorecard.
    
    Snippet to change the scorecard:
    
    ```
    
    "ScoreCard": {
    "KPIGroup": "ScoreCard",
    "RowLabels": [
    "Plan",
    "LE"
    ],
    "ColumnLabels": [
    "Volume",
    "Revenue",
    "Profit"
    ],
    "MatrixRows": 2,
    "MatrixColumns": 3
    }
    ```
5. Create a Lightning App page.
6. To show the promotion slogan and type in a single line, use the line mode.
7. Change the filter from Month to Year.
    
    ```
    
    {"
    label": "Period",
    "source": "PeriodYear",
    "name": "periodyear",
    "type": "singleselect"
    }
    ```

#### See Also

- [Configure a Real-Time Report](https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_configure_rtr.htm&release=264.0.0&type=5 "Configure a real-time report by defining KPIs, report dimensions, and metadata, then build a Lightning page to display or embed it.")