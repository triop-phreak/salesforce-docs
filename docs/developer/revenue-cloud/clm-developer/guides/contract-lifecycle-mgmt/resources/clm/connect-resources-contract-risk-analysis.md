---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b24cb3213591fa245728da1f7b8642acdd95065bd1ba253819269cd84b3b85f0
title: Contract Document Risk Analysis
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/clm/connect-resources-contract-risk-analysis.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-contract-risk-analysis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c699a492dbfa53cd2d2a0814066b66a72ffdf12890d2ba48c376037d19a1328f
products:
  - Salesforce Contracts
---

# Contract Document Risk Analysis

Start an asynchronous risk analysis for a contract document version, or get the status and results of the most recent risk analysis run.

## Resource


```nolang
/connect/contracts-ai/contract-document-version/$CONTRACT_DOCUMENT_VERSION_ID/risk-analysis
```

## Available Version

68.0

## HTTP Methods

GET, POST

## Request Parameters

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`contractDocument​VersionId`|String|ID of the contract document version to analyze.|Required|68.0|
|`contractRisk​AnalysisRunId`|String|ID of the contract risk analysis run. Available for GET only. If omitted, the response returns the most recent risk analysis run for the contract document version.|Optional|68.0|

## Example for POST


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/connect/contracts-ai/contract-document-version/0qtRM0000004CGv/risk-analysis
```

## Request Body for POST

**JSON Example**


```nolang
{
  "documentPlaybookVersionId" : "00OEE000003530L2AQ"
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`documentPlaybook​VersionId`|String|ID of the playbook version to use for risk analysis standards and comparison.|Optional|68.0|

## Response Body for POST

[Contract Risk Analysis Run](https://developer.salesforce.com/docs/revenue/responses/connect-responses-contract-risk-analysis-run-output.md)

## Example for GET


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/connect/contracts-ai/contract-document-version/0qtRM0000004CGv/risk-analysis
```

## Response Body for GET

[Contract Risk Analysis Run](https://developer.salesforce.com/docs/revenue/responses/connect-responses-contract-risk-analysis-run-output.md)

