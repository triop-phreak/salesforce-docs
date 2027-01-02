---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ab6858d411d3674627ef18cabcfb2bbe882c41e916e559006c95378c61340bb
title: Get Dashboard Metadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/api_analytics/guides/examples/dashboards/analytics-api-dashboard-example-get-dashboard-metadata.md
canonical_url: https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-dashboard-example-get-dashboard-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b34fce938bfeeca0866dd0d2c38e70a134281451a90ac2419ff488c8cfb7cbfe
products:
  - CRM Analytics
---

# Get Dashboard Metadata

Get details about dashboard metadata using a GET request.

Use a GET request on the [Dashboard Describe](https://developer.salesforce.com/docs/analytics/reference/dashboard/analytics-api-dashboard-describe-resource.md) resource to get metadata for the specified dashboard, including dashboard components, filters, layout, and the running user.

## Example Usage

```nolang
/services/data/v37.0/analytics/dashboards/01ZR00000004SknMAE/describe
```

## Example Response Body

```nolang
{
  "canChangeRunningUser" : true,
  "components" : [ {
    "componentData" : 0,
    "footer" : null,
    "header" : null,
    "id" : "01aR00000005kCmIAI",
    "properties" : {
      "aggregates" : [ {
        "name" : "s!AMOUNT"
      } ],
      "autoSelectColumns" : true,
      "filterColumns" : [ {
        "label" : "Closed",
        "name" : "CLOSED"
      }, {
        "label" : "Account Type",
        "name" : "ACCOUNT_TYPE"
      }, {
        "label" : "Annual Revenue",
        "name" : "SALES"
      } ],
      "groupings" : [ {
        "name" : "STAGE_NAME"
      } ],
      "maxRows" : null,
      "sort" : {
        "column" : "STAGE_NAME",
        "sortOrder" : "asc"
      },
      "useReportChart" : false,
      "visualizationProperties" : {
        "axisRange" : {
          "max" : null,
          "min" : null,
          "rangeType" : "auto"
        },
        "groupByType" : "cumulative",
        "legendPosition" : "Bottom",
        "showValues" : false
      },
      "visualizationType" : "Line"
    },
    "reportId" : "00OR0000000JizXMAS",
    "title" : null,
    "type" : "Report"
  }, {
    "componentData" : 1,
    "footer" : null,
    "header" : null,
    "id" : "01aR00000005awVIAQ",
    "properties" : {
      "aggregates" : [ {
        "name" : "s!AMOUNT"
      } ],
      "autoSelectColumns" : true,
      "filterColumns" : [ {
        "label" : "Closed",
        "name" : "CLOSED"
      }, {
        "label" : "Account Type",
        "name" : "ACCOUNT_TYPE"
      }, {
        "label" : "Annual Revenue",
        "name" : "SALES"
      } ],
      "groupings" : [ {
        "name" : "STAGE_NAME"
      } ],
      "maxRows" : null,
      "sort" : {
        "column" : "STAGE_NAME",
        "sortOrder" : "asc"
      },
      "useReportChart" : false,
      "visualizationProperties" : {
        "combineSmallGroups" : true,
        "legendPosition" : "Bottom",
        "showPercentages" : false,
        "showValues" : true
      },
      "visualizationType" : "Funnel"
    },
    "reportId" : "00OR0000000OFXeMAO",
    "title" : null,
    "type" : "Report"
  }, {
    "componentData" : 2,
    "footer" : null,
    "header" : null,
    "id" : "01aR00000005awTIAQ",
    "properties" : {
      "aggregates" : [ {
        "name" : "s!AMOUNT"
      } ],
      "autoSelectColumns" : true,
      "filterColumns" : [ {
        "label" : "Closed",
        "name" : "CLOSED"
      }, {
        "label" : "Account Type",
        "name" : "ACCOUNT_TYPE"
      }, {
        "label" : "Annual Revenue",
        "name" : "SALES"
      } ],
      "groupings" : null,
      "maxRows" : null,
      "sort" : null,
      "useReportChart" : false,
      "visualizationProperties" : {
        "breakPoints" : [ {
          "aggregateName" : "s!AMOUNT",
          "breaks" : [ {
            "color" : "c25454",
            "lowerBound" : 100000,
            "upperBound" : 300000
          }, {
            "color" : "c2c254",
            "lowerBound" : 300000,
            "upperBound" : 800000
          }, {
            "color" : "54c254",
            "lowerBound" : 800000,
            "upperBound" : 1000000
          } ]
        } ],
        "showPercentages" : false,
        "showTotal" : false
      },
      "visualizationType" : "Gauge"
    },
    "reportId" : "00OR0000000JizXMAS",
    "title" : null,
    "type" : "Report"
  }, {
    "componentData" : 3,
    "footer" : null,
    "header" : null,
    "id" : "01aR00000005kCnIAI",
    "properties" : {
      "aggregates" : [ {
        "name" : "s!AMOUNT"
      }, {
        "name" : "a!AMOUNT"
      } ],
      "autoSelectColumns" : false,
      "filterColumns" : [ {
        "label" : "Closed",
        "name" : "CLOSED"
      }, {
        "label" : "Account Type",
        "name" : "ACCOUNT_TYPE"
      }, {
        "label" : "Annual Revenue",
        "name" : "SALES"
      } ],
      "groupings" : [ {
        "name" : "STAGE_NAME"
      }, {
        "name" : "TYPE"
      } ],
      "maxRows" : null,
      "sort" : {
        "column" : "STAGE_NAME",
        "sortOrder" : "asc"
      },
      "useReportChart" : false,
      "visualizationProperties" : {
        "axisRange" : {
          "max" : null,
          "min" : null,
          "rangeType" : "auto"
        },
        "groupByType" : "grouped",
        "legendPosition" : "Bottom"
      },
      "visualizationType" : "Scatter"
    },
    "reportId" : "00OR0000000JizXMAS",
    "title" : null,
    "type" : "Report"
  }, {
    "componentData" : 4,
    "footer" : null,
    "header" : "My Table",
    "id" : "01aR00000005awUIAQ",
    "properties" : {
      "aggregates" : [ {
        "name" : "s!AMOUNT"
      } ],
      "autoSelectColumns" : false,
      "filterColumns" : [ {
        "label" : "Closed",
        "name" : "CLOSED"
      }, {
        "label" : "Account Type",
        "name" : "ACCOUNT_TYPE"
      }, {
        "label" : "Annual Revenue",
        "name" : "SALES"
      } ],
      "groupings" : [ {
        "name" : "INDUSTRY"
      }, {
        "name" : "CLOSE_DATE"
      } ],
      "maxRows" : null,
      "sort" : {
        "column" : "INDUSTRY",
        "sortOrder" : "asc"
      },
      "useReportChart" : false,
      "visualizationProperties" : {
        "breakPoints" : [ {
          "aggregateName" : "s!AMOUNT",
          "breaks" : [ {
            "color" : "c25454",
            "lowerBound" : null,
            "upperBound" : null
          }, {
            "color" : "c2c254",
            "lowerBound" : null,
            "upperBound" : null
          }, {
            "color" : "54c254",
            "lowerBound" : null,
            "upperBound" : null
          } ]
        } ],
        "tableColumns" : [ {
          "column" : "INDUSTRY",
          "isPercent" : false,
          "scale" : null,
          "showTotal" : false,
          "type" : "grouping"
        }, {
          "column" : "CLOSE_DATE",
          "isPercent" : false,
          "scale" : null,
          "showTotal" : false,
          "type" : "grouping"
        }, {
          "column" : "s!AMOUNT",
          "isPercent" : false,
          "scale" : null,
          "showTotal" : true,
          "type" : "aggregate"
        } ]
      },
      "visualizationType" : "Table"
    },
    "reportId" : "00OR0000000OgsOMAS",
    "title" : "My Table",
    "type" : "Report"
  }, {
    "componentData" : 5,
    "footer" : null,
    "header" : null,
    "id" : "01aR00000005kCoIAI",
    "properties" : {
      "aggregates" : [ {
        "name" : "s!AMOUNT"
      } ],
      "autoSelectColumns" : false,
      "filterColumns" : [ {
        "label" : "Closed",
        "name" : "CLOSED"
      }, {
        "label" : "Account Type",
        "name" : "ACCOUNT_TYPE"
      }, {
        "label" : "Annual Revenue",
        "name" : "SALES"
      } ],
      "groupings" : [ {
        "name" : "STAGE_NAME"
      }, {
        "name" : "TYPE"
      } ],
      "maxRows" : null,
      "sort" : {
        "column" : "STAGE_NAME",
        "sortOrder" : "asc"
      },
      "useReportChart" : false,
      "visualizationProperties" : {
        "aggregateVisualizationInfos" : [ {
          "axis" : "Y2",
          "visualizationType" : "Column"
        } ],
        "axisRange" : {
          "max" : null,
          "min" : null,
          "rangeType" : "auto"
        },
        "groupByType" : "grouped",
        "legendPosition" : "Bottom",
        "showValues" : false
      },
      "visualizationType" : "Column"
    },
    "reportId" : "00OR0000000JizXMAS",
    "title" : null,
    "type" : "Report"
  }, {
    "componentData" : 6,
    "footer" : null,
    "header" : null,
    "id" : "01aR00000005kCpIAI",
    "properties" : {
      "aggregates" : [ {
        "name" : "s!AMOUNT"
      }, {
        "name" : "a!AMOUNT"
      } ],
      "autoSelectColumns" : false,
      "filterColumns" : [ {
        "label" : "Closed",
        "name" : "CLOSED"
      }, {
        "label" : "Account Type",
        "name" : "ACCOUNT_TYPE"
      }, {
        "label" : "Annual Revenue",
        "name" : "SALES"
      } ],
      "groupings" : [ {
        "name" : "STAGE_NAME"
      } ],
      "maxRows" : null,
      "sort" : {
        "column" : "STAGE_NAME",
        "sortOrder" : "asc"
      },
      "useReportChart" : false,
      "visualizationProperties" : {
        "axisRange" : {
          "max" : null,
          "min" : null,
          "rangeType" : "auto"
        },
        "groupByType" : "none",
        "legendPosition" : "Bottom",
        "showValues" : false
      },
      "visualizationType" : "Bar"
    },
    "reportId" : "00OR0000000JizXMAS",
    "title" : null,
    "type" : "Report"
  } ],
  "description" : null,
  "developerName" : "Filtered_Dashboard",
  "filters" : [ {
    "errorMessage" : null,
    "id" : "0IBR00000004CElOAM",
    "name" : "Closed",
    "options" : [ {
      "alias" : "Open",
      "endValue" : null,
      "id" : "0ICR00000004CG4OAM",
      "operation" : "equals",
      "startValue" : null,
      "value" : "True"
    }, {
      "alias" : "Closed",
      "endValue" : null,
      "id" : "0ICR00000004CG5OAM",
      "operation" : "equals",
      "startValue" : null,
      "value" : "False"
    } ],
    "selectedOption" : null
  }, {
    "errorMessage" : null,
    "id" : "0IBR00000004CEmOAM",
    "name" : "Account Type",
    "options" : [ {
      "alias" : null,
      "endValue" : null,
      "id" : "0ICR00000004CG6OAM",
      "operation" : "equals",
      "startValue" : null,
      "value" : "Analyst"
    }, {
      "alias" : null,
      "endValue" : null,
      "id" : "0ICR00000004CG7OAM",
      "operation" : "equals",
      "startValue" : null,
      "value" : "Competitor"
    }, {
      "alias" : null,
      "endValue" : null,
      "id" : "0ICR00000004CG8OAM",
      "operation" : "equals",
      "startValue" : null,
      "value" : "Press,Prospect,Reseller"
    }, {
      "alias" : null,
      "endValue" : null,
      "id" : "0ICR00000004CG9OAM",
      "operation" : "notEqual",
      "startValue" : null,
      "value" : "Other"
    }, {
      "alias" : "Outsiders",
      "endValue" : null,
      "id" : "0ICR00000004CGAOA2",
      "operation" : "lessOrEqual",
      "startValue" : null,
      "value" : "Integrator,Partner,Prospect"
    } ],
    "selectedOption" : null
  }, {
    "errorMessage" : null,
    "id" : "0IBR0000000007cOAA",
    "name" : "Annual Revenue",
    "options" : [ {
      "alias" : null,
      "endValue" : null,
      "id" : "0ICR000000000A5OAI",
      "operation" : "lessThan",
      "startValue" : null,
      "value" : "\"400,000\""
    } ],
    "selectedOption" : null
  } ],
  "folderId" : "00lR0000000DnRZIA0",
  "id" : "01ZR00000004SknMAE",
  "layout" : {
    "columns" : [ {
      "components" : [ 0, 1, 2 ]
    }, {
      "components" : [ 3, 4 ]
    }, {
      "components" : [ 5, 6 ]
    } ],
    "gridLayout" : false
  },
  "name" : "Filtered Dashboard",
  "runningUser" : {
    "displayName" : "Vandelay Art",
    "id" : "005R0000000Hv5rIAC"
  }
}
```

