---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 339b35f142b28299a7e055bcd368e005019b2477dc2331af35772dfaafe51e39
title: Create a Report to Compare Volumes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_rtr_usecases_report_metadata.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_usecases_report_metadata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3b99818b1e664ec8a5ac689440783214f757298eb04d7a409cae940078b2ce1
description: See example report metadata JSON configurations that compare planned and prior-year volumes by category, including variations that add product hierarchy levels or quarterly and half-yearly time groupings.
products:
  - Consumer Goods
release: "264"
---
# Create a Report to Compare Volumes

See example report metadata JSON configurations that compare planned and prior-year volumes by category, including variations that add product hierarchy levels or quarterly and half-yearly time groupings.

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

Here’s how you can create a report that shows the comparison of planned volumes and prior year volumes for each category.

The report contains only total values for the entire period and monthly data isn’t.

You can select multiple accounts and categories, and define the time range of the report.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example

![Account categiry report](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/usecase_1.png)

```

{
  "datasources": [
    {
      "name": "AccountMonthlyMeasures"
    }
  ],
  "attributes": {
    "productdimension": [
      {
        "name": "category"
      }
    ],
    "timedimension": [
      {
        "name": "Total"
      }
    ],
    "kpidimension": [
      {
        "name": "main",
        "type": "filter",
        "measures": [
          {
            "name": "PYShipment",
            "label": "PY Volume"
          },
          {
            "name": "PlanTotalVolumeResult",
            "label": "Plan Volume"
          },
          {
            "name": "PlanvsLYVolumeResult",
            "label": "Plan Vs PY"
          }
        ]
      }
    ]
  },
  "filters": [
    {
      "label": "Period",
      "type": "periodmonth",
      "name": "periodmonth"
    },
    {
      "type": "multiselect",
      "name": "accountsfids",
      "label": "Accounts",
      "source": "PlanAccounts"
    },
    {
      "type": "multiselect",
      "label": "Categories",
      "level": "category",
      "name": "productsfids",
      "source": "Products"
    }
  ],
  "uimapping": {
    "FlatList": {
      "rowdims": [
        "productdimension",
        "kpidimension"
      ],
      "coldims": [
        "timedimension"
      ],
      "layout": {
        "colstyles": {
          "product": {
            "width": "200px"
          },
          "time": {
            "width": "200px"
          },
          "kpi": {
            "width": "200px"
          }
        },
        "rowstyles": {}
      }
    }
  }
}
```

This configuration generates a flatList report that does the following:

- Retrieve data from promotion and account writebacks using AccountMonthlyMeasures datasource.
- Read data at the product level identified by name: category. The productdimension metadata has the name that determines the product level: productdimension = 'category'.
- Aggregate monthly values to total and provide a single value for each KPI/product combination using timedimension = 'Total'.
- Fetch two KPIs that are defined in kpidimension, Planend Volume and PY volume, and calculate the percentage Plan Vs PY.
- Has these filters:
    - periodmonth to let you define the time scope of the report by selection of year, start month, and total number of months
    - accountsfids as multiple selections to let you select accounts
    - productsfids as multiple selections to let you select products of certain level defined in level attribute
- Generate a flatList as configured in UIMapping. The flatList has rowdim and coldim. The rowdim is defined as product and KPI. So the first column is product, and the second column is KPI. All data will be grouped by product, and KPI combination, which means for each category three KPI rows are shown. The coldim is defined as time that has a single data column for Total values.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example You can modify the report to show category, sub category, and brand totals for each KPI without changing the filters.

![Account category report with all product levels](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/usecase_2.png)

Here are the changes you must make:

- Define product levels (category, sub category, and brand) in product dimension to retrieved data for the lowest product level (brand) and then added to calculate the values for the higher product levels.
- Define a grouping section for flatList.

```
{
  "datasources": [
    {
      "name": "AccountMonthlyMeasures"
    }
  ],
  "attributes": {
    "productdimension": [
      {
        "name": "category"
      },
      {
        "name": "subcategory"
      },
      {
        "name": "brand"
      }
    ],
    "timedimension": [
      {
        "name": "Total"
      }
    ],
    "kpidimension": [
      {
        "name": "main",
        "type": "filter",
        "measures": [
          {
            "name": "PYShipment",
            "label": "PY Volume"
          },
          {
            "name": "PlanTotalVolumeResult",
            "label": "Plan Volume"
          },
          {
            "name": "PlanvsLYVolumeResult",
            "label": "Plan Vs PY"
          }
        ]
      }
    ]
  },
  "filters": [
    {
      "label": "Period",
      "type": "periodmonth",
      "name": "periodmonth"
    },
    {
      "type": "multiselect",
      "name": "accountsfids",
      "label": "Accounts",
      "source": "PlanAccounts"
    },
    {
      "type": "multiselect",
      "label": "Categories",
      "level": "category",
      "name": "productsfids",
      "source": "Products"
    }
  ],
  "uimapping": {
    "FlatList": {
      "rowdims": [
        "productdimension",
        "kpidimension"
      ],
      "coldims": [
        "timedimension"
      ],
      "grouping": {
        "rows": [
          [
            "subcategory"
           
          ],
          [
            "category"
          ]
        ],
        "cols": []
      },
      "layout": {
        "colstyles": {
          "product": {
            "width": "200px"
          },
          "time": {
            "width": "200px"
          },
          "kpi": {
            "width": "200px"
          }
        },
        "rowstyles": {}
      }
    }
  }
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example You can further modify the report to see quarterly and halfyearly comparison for each value.

![Score Card report comparing PY Volume, Plan Volume, and Plan vs PY by product across quarterly and half-yearly columns](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/usecase_3.png)

These are the configuration changes you must make:

- Introduce additional time dimensions in the order of time hierarchy. For example, Total, HalfYear, and Quarter.
- Define the grouping for the time dimension.

```
{
  "datasources": [
    {
      "name": "AccountMonthlyMeasures"
    }
  ],
  "attributes": {
    "productdimension": [
      {
        "name": "category"
      },
      {
        "name": "subcategory"
      },
      {
        "name": "brand"
      }
    ],
    "timedimension": [
      {
        "name": "Total"
      },
      {
        "name": "HalfYear"
      },
      {
        "name": "Quarter"
      }
    ],
    "kpidimension": [
      {
        "name": "main",
        "type": "filter",
        "measures": [
          {
            "name": "PYShipment",
            "label": "PY Volume"
          },
          {
            "name": "PlanTotalVolumeResult",
            "label": "Plan Volume"
          },
          {
            "name": "PlanvsLYVolumeResult",
            "label": "Plan Vs PY"
          }
        ]
      }
    ]
  },
  "filters": [
    {
      "label": "Period",
      "type": "periodmonth",
      "name": "periodmonth"
    },
    {
      "type": "multiselect",
      "name": "accountsfids",
      "label": "Accounts",
      "source": "PlanAccounts"
    },
    {
      "type": "multiselect",
      "label": "Categories",
      "level": "category",
      "name": "productsfids",
      "source": "Products"
    }
  ],
  "uimapping": {
    "FlatList": {
      "rowdims": [
        "productdimension",
        "kpidimension"
      ],
      "coldims": [
        "timedimension"
      ],
      "grouping": {
        "rows": [
          [
            "subcategory",
            "Total"
          ],
          [
            "category",
            "Total"
          ]
        ],
        "cols": [
          [
            "Total"
          ],
          [
            "HalfYear"
          ],
          [
            "Quarter"
          ]
        ]
      },
      "layout": {
        "colstyles": {
          "product": {
            "width": "200px"
          },
          "time": {
            "width": "200px"
          },
          "kpi": {
            "width": "200px"
          }
        },
        "rowstyles": {}
      }
    }
  }
}
```