---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93ba209b7ffd80e28bd355c972cf883cfc2aa6ea7296dc25af8b3907c907fc12
title: Set a Sticky Dashboard Filter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/api_analytics/guides/examples/dashboards/analytics-api-dashboard-set-filter.md
canonical_url: https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-dashboard-set-filter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 76503826c6e0b921dc99442201522986bb83fcc0e043a05f0cbe9178a2dc0400
products:
  - CRM Analytics
---

# Set a Sticky Dashboard Filter

Set a default filter value which gets applied to a dashboard when you open it. The default filter value you specify only applies to you (other people won’t see it when they open the dashboard). If you change the filter value while viewing the dashboard, then the filter value you set in the user interface overwrites the value you set via the API. To set sticky filters for a dashboard, `canUseStickyFilter` must equal `true`.

Use a PATCH request on the [Dashboard Results](https://developer.salesforce.com/docs/analytics/reference/dashboard/analytics-api-dashboard-results-resource.md) resource and append the parameter `isStickyFilterSave=true` to set a sticky filter.

In the request body, set the `selectedOption` property to the index of the filter option you’d like to apply.

## Example Usage

```nolang
/services/data/v40.0/analytics/dashboards/0IBR00000004D4iOAE?isStickyFilterSave=true
```

## Example Request Body

```nolang
{
  "filters" : [ {
    "errorMessage" : null,
    "id" : "0IBR00000004D4iOAE",
    "name" : "Billing City",
    "options" : [ {
      "alias" : "New York City",
      "endValue" : null,
      "id" : "0ICR00000004FtQOAU",
      "operation" : "equals",
      "startValue" : null,
      "value" : "New York City"
      }, {
      "alias" : "Chicago",
      "endValue" : null,
      "id" : "0ICR00000004FtROAU",
      "operation" : "equals",
      "startValue" : null,
      "value" : "Chicago"
      }, {
      "alias" : "Los Angeles",
      "endValue" : null,
      "id" : "0ICR00000004FtSOAU",
      "operation" : "equals",
      "startValue" : null,
      "value" : "Los Angeles"
      }
    ],
    "selectedOption" : 1
    }
  ]
}
```

## Example Response Body

If successful, an empty response body is returned.

