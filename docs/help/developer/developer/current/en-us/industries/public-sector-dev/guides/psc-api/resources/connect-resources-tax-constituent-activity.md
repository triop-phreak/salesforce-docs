---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0526c0b9256a022fb1f09d5399c7918affa80387cf755c92517f4b24c861ec8f
title: Tax Constituent Activity (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/resources/connect-resources-tax-constituent-activity.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-resources-tax-constituent-activity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3140b2516117e3ce4830ddc2749c20f58da56c4b4f8a0034fc45eab85162a077
products:
  - Public Sector
---

# Tax Constituent Activity (POST)

Returns activity for the logged-in taxpayer for a single tax year. The response includes only the views and sub-views the request selects: filings, documents, payments, refunds, and assessments.

## Resource


```nolang
/connect/public-sector/tax-revenue/tax-account/activities
```

## Available Version

68.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example


```nolang
{
  "taxYear": 2025,
  "views": {
    "filings": { "subViews": ["participants", "lineItems", "address"] },
    "payments": {},
    "documents": { "subViews": ["items"] }
  }
}

```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`taxYear`|String|The tax year to return activity for. For example, 2025.|Required|68.0|
|`includeAllViews`|Boolean|When true, every view is returned and views is ignored. Default is false.|Optional|68.0|
|`views`|Map\<String, [TaxActivityViewInput](https://developer.salesforce.com/docs/industries/public-sector-dev/requests/connect-requests-tax-activity-view-input.md)>|Views to return, each with the sub-views to expand. Allowed keys are filings, payments, refunds, assessments, and documents. Sub-views are filings: participants, lineItems, address; assessments: lineItems; documents: items. Payments and refunds have no sub-views. When includeAllViews is false, only keys present in this map are returned. An empty or omitted map returns no views. Unknown view keys are rejected.|Optional|68.0|

## Response Body for POST

[Tax Constituent Activity](https://developer.salesforce.com/docs/industries/public-sector-dev/responses/connect-responses-tax-constituent-activity.md)

## Request Parameters for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`taxRevenueActivityInputRepresentation`|Object|Required. Tax year and the views to return. An empty or omitted views map returns no views. The request body maps to [`TaxRevenueActivityInput`](https://developer.salesforce.com/docs/industries/public-sector-dev/requests/connect-requests-tax-constituent-activity-input.md) .|Required|68.0|

