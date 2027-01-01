---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93654766f813ac3ede7dd328e48e33b89dd16cca59c84477c47d42f292c3ca78
title: Create a Account Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_rtr_concept_acc_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_acc_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d913ac678f150c295d729e35ebd3b180f73fed9549ad90d111a2ac965bc45988
description: Configure the reporting metadata, KPIs, and Lightning page components to build a real-time report that shows planned volume and other measures for an account.
products:
  - Consumer Goods
release: "264"
---
# Create a Account Report

Configure the reporting metadata, KPIs, and Lightning page components to build a real-time report that shows planned volume and other measures for an account.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65219e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65219e66 ">To create an account report:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65219e66 ">CGCloud Real-Time Reporting Admin</td>

          </tr>
        </tbody>
      </table>

An Account report shows a list of products with their planned volume.

You can include an option to choose the time range you want to investigate for an account. Also, you can choose the right set of products by applying filters.

1. Create a reporting metadata.
    1. To view monthly data in an account report, set the datasource to Account Monthly Measures.
        
        You can also set this option to Account Weekly Measures to view the data on a weekly level. With the Account Monthly Measure or Account Weekly Measure datasource, you can use the Promotion or Account Reporting KPIs that can be filtered and shown in the report. You can use this snippet as the first entry:
        
        ```
        "datasources": [ {
        "name": "AccountMonthlyMeasures"
        }]
        ```
    2. Configure attributes.
        
        Attributes must include product dimension, time dimension, and KPI dimension.
    3. Define filters.
        
        Typically, an account report uses time, account, and product filters.
    4. Configure the UI.
        
        Use rowtypefilter to filter different levels of grouped rows. In this snippet, 2 is the highest level and if you remove 2, the highest level isn’t shown.
        
        ```
        "uimapping": {
        "ProgressBar1": {
        "KPIGroup": "ScoreCard",
        "value": "APActualizedTotalVolume",
        "minValue": 0,
        "maxValue": "RTRAPPlanTotalVolume"
        18
        Real Time Reporting Account Report
        Salesforce Confidential
        },
        "Gauge1": {
        "KPIGroup": "ScoreCard",
        "value": "RTRAPPlanVsLYVolume",
        "minValue": -30,
        "maxValue": 30,
        "distributiontype": "equal",
        "distributionvalue": 5
        },
        "FlatList": {
        "rowdims": [
        "productdimension",
        "timedimension"
        ]
        "coldims": [
        "kpidimension"
        ],
        "grouping": {
        "cols": [],
        "rows": [
        [ "brand"],
        [ "Total"]
        ]
        },
        "layout": { "configuration": [
        {
        "columns": [
        {
        "label": [
        "Product"],
        "values": [
        "productdimension.id"
        ],
        "format": [
        "string"
        ],
        "style": {
        "width": "250px"
        },
        "mode": "value",
        "fixed": true,
        "coltype": "attribute"
        },
        {
        "format": [
        "number"
        ],
        "style": {
        "width": "100px"
        },
        "mode": "value",
        "fixed": false,
        "coltype": "value"}
        ],
        "rowtypefilter": [0, 1, 2]
        }]
        },
        }}
        ```
2. Create a Lightning App page.
3. Define the Account Detail flatlist.
4. Add reporting KPIs to the flatlist.
    
    An account report must include all KPIs that a KAM requires to support their work. To show KPIs in a real-time report, add these KPI definitions in the report metadata. For example, add KPIs such as gross revenue, spend, net revenue, profit, and profit margin. Typically, the latest estimates and actual values for these KPIs are also added in the report.
    
    ```
    {"
    label": "Plan Gross Revenue",
    "name": "GrossRevenuePlan"
    },
    {"
    label": "Plan Spend",
    "name": "TotalSpendPlan"
    },
    {"
    label": "Plan Net Revenue",
    "name": "NetRevenuePlan"
    },
    {"
    label": "Plan Profit",
    "name": "ProfitPlan"
    },
    {"
    label": "Plan Profit Margin",
    "name": "ProfitMarginPlan"
    },
    {"
    label": "LE Volume",
    "name": "VolumeLE"
    },
    {"
    label": "LE Gross Revenue",
    "name": "GrossRevenueLE"
    },
    {"
    label": "LE Total Spend",
    "name": "TotalSpendLE"
    },
    {"
    label": "LE Net Revenue",
    "name": "NetRevenueLE"
    },
    {"
    label": "LE Profit",
    "name": "ProfitLE"
    },
    {"
    label": "LE Profit Margin",
    "name": "ProfitMarginLE"
    },
    {"
    label": "Actual Volume",
    "name": "APActualizedTotalVolume"
    },
    {"
    label": "Actual Revenue",
    "name": "APActualTotalManuRevenue"},
    {"
    label": "Actual Spend",
    "name": "TotalSpendActual"
    },
    {"
    label": "Actual Net Revenue",
    "name": "NetRevenueActual"
    },
    {"
    label": "Actual Profit",
    "name": "ProfitActual"
    },
    {"
    label": "Actual Profit Margin",
    "name": "ProfitMarginActual"
    }
    ```
5. Add a scorecard.
    
    The KPIs to be shown in a scorecard are defined in the KPI dimension with type as scorecard. Enhance the UI of the report by adding a section in UIMapping along with flatlist.
    
    ```
    "ScoreCard1": {
    "KPIGroup": "ScoreCard1",
    "RowLabels": [
    "Plan",
    "LE",
    "Actual"
    ],
    "ColumnLabels": [
    "Volume",
    "Gross Revenue",
    "Total Spend",
    "Net Revenue",
    "Profit",
    "Profit Margin (%)"
    ],
    "MatrixRows": 3,
    "MatrixColumns": 6
    }
    ```
6. To view data in a reporting page, edit the Lightning App page and add the scorecard component (TPM\_RTR\_ScoreCard).
7. Add charts.

#### See Also

- [Configure a Real-Time Report](https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_configure_rtr.htm&release=264.0.0&type=5 "Configure a real-time report by defining KPIs, report dimensions, and metadata, then build a Lightning page to display or embed it.")