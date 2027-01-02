---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52016b3b3acfeaae4f24b4cb40bbf2e21bd414d2295c869c42eb0596d6927fb1
title: Synchronization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/health-scores/connect-resources-trigger-scores-sync.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-trigger-scores-sync.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50e901857f2c32d602473c4e5fe59d75a4c47b6e98bd1607d4e702cc62afddd5
products:
  - Health
---

# Synchronization

Synchronize the calculated score from the Data Cloud for a given score category. The fetched scores are stored in the HealthScore object.

The sync API first validates that the score category is mapped to a valid Data Cloud Calculated Insight. If this step is successful, the request is then passed to the Messaging queue where the scores are fetched from Data Cloud. After the messaging queue fetches the scores, they are then submitted to a bulk job that inserts the new scores in HealthScore.

## Resource


```nolang
/connect/health/scores/synchronization
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org, and replace `{XX.X}` with the API version.


```nolang
https://{yourInstance}.salesforce.com/services/data/v{XX.X}/connect​/health/scores/synchronization
```

## Available Version

55.0

## Requires Chatter

No

## HTTP Methods

POST

## Root XML tag

`<HpiScoreSyncInput>`

## JSON example


```nolang
{
   "categoryName" : "HPI"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`categoryName`|String|The name of the score category for which the score synchronization is triggered.|Required|55.0|
|`debugMode`|Boolean|For internal use only.|Optional|55.0|
|`timestamp`|String|For internal use only.|Optional|55.0|

## Response Body for POST

[HPI Score Sync Output](https://developer.salesforce.com/docs/industries/responses/connect-responses-hpi-score-sync-output.md)

