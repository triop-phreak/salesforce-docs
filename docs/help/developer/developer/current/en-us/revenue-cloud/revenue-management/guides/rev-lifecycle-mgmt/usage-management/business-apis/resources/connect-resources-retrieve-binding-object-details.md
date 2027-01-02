---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00b8fa2bc832ee4be71ad17a73bf0e439d8d55feda4facec244fdf2cb21e7145
title: Binding Object Usage Details (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/resources/connect-resources-retrieve-binding-object-details.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-retrieve-binding-object-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c9d68bf395a14ebd2179e9c50b22760d0df3cfbf20720672e5c95f2387c8766
products:
  - Revenue Cloud
---

# Binding Object Usage Details (GET)

Get details of grants, resources, rates, and any configured policies for a specified binding object.

Use this API to display the details for a binding object during the selling journey. Additionally, display the details after assetization on the selected binding objects.

The supported binding objects are Account, Contract, BindingObjectCustomExt, or Anchor Asset that's not bound to a target.

## Resource


```nolang
/revenue/usage-management/binding-objects/{bindingObjectId}/actions/usage-details
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/revenue/usage-management/binding-objects/{1BRxx0000004C9EGAU}/actions/usage-details?effectiveDate=2025-08-07
```

## Available Version

65.0

## HTTP Methods

GET

## Path Parameter for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`bindingObjectId`|String|ID of the binding object.|Required|65.0|

## Query Parameter for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`effectiveDate`|String|Date filter that's used to retrieve the grants, rates, and applicable policies as of the specified date in `yyyy-MM-dd` format.|Required|65.0|

## Response Body for GET

[Binding Object Usage Detail](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-usage-detail-binding-object-output.md)

