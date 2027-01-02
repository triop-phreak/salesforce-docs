---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dae0b52c607d44098a8acd95f9aa3b9baecdb4eeb82e55dc1c222b49b875a7fe
title: Synchronization Status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/health-scores/connect-resources-get-sync-status.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-get-sync-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d55b83fe8a8b1b76aa14437e7d6c3b46d54de9a58bf2fa1a8fb4c64b66979ab
products:
  - Health
---

# Synchronization Status

Fetch the synchronization status for a given score category.

## Resource


```nolang
/connect/health/scores/synchronization/status/${scoreCategory}
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org, and replace `{XX.X}` with the API version.


```nolang
https://{yourInstance}.salesforce.com/services/data/v{XX.X}/connect​/health/scores/synchronization/status/HPI
```

## Available Version

55.0

## Requires Chatter

No

## HTTP Methods

GET

## Request Parameters

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`scoreCategory`|String|The name of the score category for which the score synchronization status must be fetched.|Required|55.0|

## Response Body for GET

[HPI Score Sync State Output](https://developer.salesforce.com/docs/industries/responses/connect-responses-hpi-score-sync-state-output.md)

