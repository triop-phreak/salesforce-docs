---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5eccb4a5fc55d96e6ee8b12454065e6dc45eb06e0e0684e94217b987ae278a3d
title: Tax Revenue Activity Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/requests/connect-requests-tax-constituent-activity-input.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-tax-constituent-activity-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a6bba687ae5d42526ea487015d06941a7f5c0e7e8421c029963592e6895520f
products:
  - Public Sector
---

# Tax Revenue Activity Input

Input for a tax activity query. Send a tax year and the views and sub-views to return.

## JSON Example


```nolang
{
  "taxYear": "2025",
  "views": {
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`taxYear`|String|The tax year to return activity for. For example, 2025.|Required|68.0|
|`includeAllViews`|Boolean|When true, every view is returned and views is ignored. Default is false.|Optional|68.0|
|`includeAllSubViews`|Boolean|When true, every view is returned and `views` is ignored. Default value is false.|Optional|68.0|
|`views`|Map\<String, [TaxActivityViewInput](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-tax-activity-view-input.md)>|Views to return, each with the sub-views to expand. Allowed keys are filings, payments, refunds, assessments, and documents. Sub-views are filings: participants, lineItems, address; assessments: lineItems; documents: items. Payments and refunds have no sub-views. When includeAllViews is false, only keys present in this map are returned. An empty or omitted map returns no views. Unknown view keys are rejected.|Optional|68.0|

