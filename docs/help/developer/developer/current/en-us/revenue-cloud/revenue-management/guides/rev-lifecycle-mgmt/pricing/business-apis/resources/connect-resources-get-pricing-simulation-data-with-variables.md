---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5f15fe5c9e98df6c2056e930b60339992d65d5ca5727723f873fae47c793904
title: Pricing Simulation Input Variables With Data (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/resources/connect-resources-get-pricing-simulation-data-with-variables.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-get-pricing-simulation-data-with-variables.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9eb0094d478e40c65352dc70b852d78af733d020c644e6d1028b401c580e0356
products:
  - Revenue Cloud
---

# Pricing Simulation Input Variables With Data (GET)

Get details of the pricing simulation input variables along with associated data.

## Resource


```nolang
/connect/core-pricing/simulationInputVariablesWithData
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/core-pricing/simulationInputVariablesWithData?expressionSetVersionId={9QMxx0000004CDsGAM}&entityId={0Q0xx0000004C92CAE}&contextDefinitionId={SalesTransactionContext__stdctx}&contextMappingId={QuoteEntitiesMapping}
```

## Available Version

64.0

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`context​DefinitionId`|String|ID or developer name of the context definition.|Required|64.0|
|`contextMapping​Id`|String|ID or name of the context mapping that's used.|Required|64.0|
|`entityId`|String|ID of a quote or an order.|Required|64.0|
|`expressionSet​VersionId`|String|ID of the expression set that starts with `9QM`.|Required|64.0|

## Response Body for GET

[Pricing Simulation Input Variables With Data](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-pricing-simulation-input-variables-with-data-output.md)

