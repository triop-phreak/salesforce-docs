---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1b82a5761c732d0ccbaaea97d667b91923de274ce28c2befe038c030dd75759
title: Create a Account Monthly View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_rtr_concept_monthly_view_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_monthly_view_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8115c74b7c263edd7cf90100232350fd78cc623a9064733fb1e4241cfe1dc3f
description: In the Account report, the focus is on multiple KPIs for a single time range. To view data in months or weeks to compare the data for planned volume for the current and previous years, create a report to show time as columns.
products:
  - Consumer Goods
release: "264"
---
# Create a Account Monthly View

In the Account report, the focus is on multiple KPIs for a single time range. To view data in months or weeks to compare the data for planned volume for the current and previous years, create a report to show time as columns.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94302e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94302e66 ">To create an account monthly view:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94302e66 ">CGCloud Real-Time Reporting Admin</td>

          </tr>
        </tbody>
      </table>

1. Create a report metadata with Monthly Volume Comparison Report as the internal name.
2. Create a reporting Lightning App page with header, filter, and flatlist.
3. Modify the list of KPI definitions in the flatlist.
    
    The account report shows only a few KPIs that appear as rows. The list is confined to planned volume to compare between the current and prior year values. To add KPIs to the KPI definition list, change the KPI dimensions.
    
    ```
    
    "measures": [
    {"
    name": "PYShipment",
    "label": "PY Volume"
    },
    {"
    name": "PlanTotalVolumeResult",
    "label": "Plan Volume"
    },
    {"
    name": "PlanvsLYVolumeResult",
    "label":
    ```
    
    These KPIs can be shown as columns in a flatlist.
    
    ```
    
    "coldims": [
    "timedimension"
    ],
    "rowdims": [
    "productdimension",
    "kpidimension"
    ]
    ```
    
    ```
    
    "timedimension": [
    {"
    name": "Total"
    },
    {"
    name": "Year"
    }, {
    "name": "HalfYear"
    },
    {"
    name": "Quarter"
    },
    {"
    name": "Month"
    } ],
    ```
    
    ```
    
    "grouping": {
    "cols": [
    [
    "Total"
    ],
    [
    "Year"
    ],
    [
    "HalfYear"
    ],
    [
    "Quarter"
    ],
    [
    "Month"
    ] ],
    ```
    
    ```
    
    {"
    label": [
    "Measure"
    ],
    "values": [
    "kpidimension"
    ],
    "format": [
    "string"
    ],
    "style": {
    "width": "200px"
    },
    "mode": "value",
    "fixed": true,
    "coltype": "attribute"
    },
    ```
    
    ```
    "rows": [
    [
    "category",
    "brand"
    ],
    []
    ]
    ```
    
    ```
    
    "kpidimension": [
    {"
    measures": [
    {"
    name": "PYShipment",
    "label": "PY Volume"
    },
    {"
    name": "PlanTotalVolumeResult",
    "label": "Plan Volume"
    },
    {
    "name": "PlanvsLYVolumeResult",
    "label": "Plan Vs PY"
    } ],
    "type": "filter",
    "name": "Plan"
    },
    {"
    name": "Target",
    "type": "filter",
    "measures": [
    {"
    name": "PlanNetRevenueResult",
    "label": "Revenue"
    },
    {"
    name": "PlanManuProfitResult",
    "label": "Profit"
    }]
    }
    To switch between the measures displayed, a measure group is added to the filter
    section.
    {"
    type": "singleselect",
    "name": "kpigroup",
    "label": "Measure group",
    "source": "KPIGroup",
    "defaultValue": "<<FIRST_VALUE>>"
    }
    ```
4. Show months as columns and KPIs as rows.
    
    Time dimension or KPI dimension can be shown as columns. Therefore, in this report, configure the report to show the time frame (months) as columns and the KPI values as rows by using the rowdims and coldims properties of UIMapping.
    
    ```
    
    "measures": [
    {"
    name": "PYShipment",
    "label": "PY Volume"
    },
    {"
    name": "PlanTotalVolumeResult",
    "label": "Plan Volume"
    },
    {"
    name": "PlanvsLYVolumeResult",
    "label":
    ```
    
    As a result, the total values for the corresponding period, weeks or months, is shown as columns. You can group data to change the grouping of columns to months. To add more levels, change the time dimension in the attributes section.
    
    Here’s a snippet to add values to the time dimension.
    
    ```
    
    "timedimension": [
    {"
    name": "Total"
    },
    {"
    name": "Year"
    }, {
    "name": "HalfYear"
    },
    {"
    name": "Quarter"
    },
    {"
    name": "Month"
    } ],
    ```
    
    After adding these values, you can change the grouping. Here’s a snippet to change the grouping.
    
    ```
    
    "grouping": {
    "cols": [
    [
    "Total"
    ],
    [
    "Year"
    ],
    [
    "HalfYear"
    ],
    [
    "Quarter"
    ],
    [
    "Month"
    ]
    ],
    ```
    
    As a result, columns show the data aggregated per month, quarter, half year, year, and total levels.
5. Add columns with KPI names.
    
    With the product level and measure values added, the measure names are also shown in a report.
    
    Snippet to add measure names:
    
    ```
    
    {"
    label": [
    "Measure"
    ],
    "values": [
    "kpidimension"
    ],
    "format": [
    "string"
    ],
    "style": {
    "width": "200px"
    },
    "mode": "value",
    "fixed": true,
    "coltype": "attribute"
    },
    ```
6. Add a grouping.
    
    You can group the data category in addition to the brand. With more grouping rows, highlight the various levels of aggregation to make a report more comprehensive.
    
    To add category as a grouping level, add category in the product dimension. Snippet to change grouping:
    
    ```
    
    "rows": [
    [
    "category",
    "brand"
    ],
    []
    ]
    ```
7. Add a measure group filter.
    
    You can group the measures of a filter and switch between those groups.
    
    To compare the current planning status against the targets, you can add multiple rows to a report, but multiple rows make a report difficult to read. For these reports, it’s easy to switch between volume planning measures and target measures by grouping the measures of a filter. List a second group of measures in the KPI dimension.
    
    Snippet to add a measure group filter.
    
    ```
    
    "kpidimension": [
    {"
    measures": [
    {"
    name": "PYShipment",
    "label": "PY Volume"
    },
    {"
    name": "PlanTotalVolumeResult",
    "label": "Plan Volume"
    },
    {"
    name": "PlanvsLYVolumeResult",
    "label": "Plan Vs PY"
    } ],
    "type": "filter",
    "name": "Plan"
    },
    {"
    name": "Target",
    "type": "filter",
    "measures": [
    {"
    name": "PlanNetRevenueResult",
    "label": "Revenue"
    },
    {"
    name": "PlanManuProfitResult",
    "label": "Profit"
    }]
    }
    To switch between the measures displayed, a measure group is added to the filter
    section.
    {"
    type": "singleselect",
    "name": "kpigroup",
    "label": "Measure group",
    "source": "KPIGroup",
    "defaultValue": "<<FIRST_VALUE>>"
    }
    ```

#### See Also

- [Configure a Real-Time Report](https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_configure_rtr.htm&release=264.0.0&type=5 "Configure a real-time report by defining KPIs, report dimensions, and metadata, then build a Lightning page to display or embed it.")