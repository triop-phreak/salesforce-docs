---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a32ab66a9fcd22fcccf6cbd6300d91566b068452a150051d1ca6940bdbc0ba91
title: Custom Time Zone Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_setup_time_zone_support_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_setup_time_zone_support_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5154a69f071d848f8befb872df11e512e79b22c9378b987baab1245664e189eb
description: Keep these considerations in mind when working with custom time zones.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Custom Time Zone Considerations

Keep these considerations in mind when working with custom time zones.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in: <a href="https://help.salesforce.com/articleView?id=bi_tutorials.htm&amp;language=en_US" target="_blank"><strong>Developer</strong> Edition</a></td></tr></tbody></table>

Create Data Source Links in a Time Zone Enabled Dashboard

You can create data source links using date fields (DateOnly and DateTime) in time zone enabled datasets. If two datasets are linked using the parent date field (such as CreateDate), all components of the date field (such as year and year-month) are automatically linked.

Data source links between a static step and an individual date component of a DateOnly or DateTime field aren’t supported.

Bind Dates in a Time Zone Enabled Dashboard

When binding dates in a time zone enabled dashboard, you refer to date fields differently. Note the following differences between GMT-only dashboards and time zone enabled dashboards.

 
| GMT-Only Dashboards | Time Zone Enabled Dashboards |
| --- | --- |
| `cell(myStep.selection, 0, "CloseDate_year")` | `cell(myStep.selection, 0, "year_CloseDate")` |
| `cell(myStep.selection, 0, "CloseDate_year~~~CloseDate_month")` | `cell(myStep.selection, 0, "year-month_CloseDate")` |
| `asEquality("CreateDate_year", "Region")` | `asEquality(["year", "CreateDate"], "Region")` |
| `asDateRange("CreateDate('year', 'month', 'day')")` | `asDateRange("CreateDate")` |

Use Compact Form Queries in a Time Zone Enabled Dashboard

When adding dates in compact form queries, the syntax is different in time zone supported dashboards. Note the following differences between GMT-only dashboards and time zone supported dashboards.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71291e198">Query Component</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71291e201">GMT-only Dashboards</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71291e204">Time Zone Supported Dashboards</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Query Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d71291e198 ">Date Measure</td>

                <td data-label="GMT-only Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d71291e201 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>"measures": [
    ["sum", "Ship_Date_day_epoch"]
]</code></pre>
                </td>

                <td data-label="Time Zone Supported Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d71291e204 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>"measures": [
    ["sum", ["epochDay","Ship_Date"]]
]</code></pre>
                </td>

              </tr>
              <tr class="">
                <td data-label="Query Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d71291e198 ">Group by Date</td>

                <td data-label="GMT-only Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d71291e201 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>"groups": [
    "CloseDate_Year"
]</code></pre>
                </td>

                <td data-label="Time Zone Supported Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d71291e204 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>"groups": [
    ["year", "CloseDate"]
]</code></pre>
                </td>

              </tr>
              <tr class="">
                <td data-label="Query Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d71291e198 ">Group by Date</td>

                <td data-label="GMT-only Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d71291e201 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>"groups": [
    [
        "CloseDate_Year",         
        "CloseDate_Quarter"
    ]
]</code></pre>
                </td>

                <td data-label="Time Zone Supported Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d71291e204 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>"groups": [
    ["year-quarter", "CloseDate"]
]</code></pre>
                </td>

              </tr>
              <tr class="">
                <td data-label="Query Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d71291e198 ">Filter by Date</td>

                <td data-label="GMT-only Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d71291e201 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>"filters": [
  [
     "Created Date",
     [
         [
            1359504000000,
            1486425600000
         ]
     ],
     "&gt;=&lt;="
  ]
]</code></pre>
                </td>

                <td data-label="Time Zone Supported Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d71291e204 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>"filters": [
  [
    "Created Date",
    [
       [
          "2013-01-30 00:00:00",
          "2017-02-02 23:59:59"
       ]
    ],
    "&gt;=&lt;="
  ]
]</code></pre>
                </td>

              </tr>
              <tr class="">
                <td data-label="Query Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d71291e198 ">Filter by Date</td>

                <td data-label="GMT-only Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d71291e201 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>"filters": [
  [
    "Opportunity.CloseDate",
      [
        [
          [
            "quarter",
            -2
          ],
          [
            "quarter",
            0
          ]
        ]
      ],
      "&gt;=&lt;="
  ]
]
</code></pre>
                </td>

                <td data-label="Time Zone Supported Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d71291e204 ">Unchanged</td>

              </tr>
              <tr class="">
                <td data-label="Query Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d71291e198 ">Order by Date</td>

                <td data-label="GMT-only Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d71291e201 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>"Order": [
 [
  "CreateDate_year", 
  {
   "ascending": true
  }
 ]
]
</code></pre>
                </td>

                <td data-label="Time Zone Supported Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d71291e204 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>"order": [
  [
   ["year", "CreateDate"],
   {
    "ascending": true
   }
  ]
]</code></pre>
                </td>

              </tr>
            </tbody>
          </table>

Other Considerations

You can’t view converted date-time values in a lens.

Time zone enabled dashboards don’t support these features:

- Notifications
- Subscriptions
- Watchlists
- Natural language queries
- Data source connections between a static step and a dataset date field
- Displaying month names, such as “Jan” and “Feb” (months display as numbers only, such as “01” and “02”)
- Remote text-based search on date fields in list widgets