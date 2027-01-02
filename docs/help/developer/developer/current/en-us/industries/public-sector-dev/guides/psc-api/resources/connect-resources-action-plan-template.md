---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a28065feae8af6a8147006b1345b22f0594d5dccddf43c3d234732b691f205aa
title: Action Plan Templates (GET, POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/resources/connect-resources-action-plan-template.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-resources-action-plan-template.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e22b98a671e63a1c6db2453212107c601302b85977521fe40a4531728116ed3
products:
  - Public Sector
---

# Action Plan Templates (GET, POST)

API to create and get Action Plan Template items. An Action Plan Template has a default set of parameters required to create an Action Plan.

## Resource


```nolang
/connect/action-plan/actionplantemplateversion/${actionPlantemplateId}
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/68.0/connect/action-plan/actionplantemplateversion/0PTS60000004C9DOAU?allowOverrides=true
```

## Available Version

57.0

## Requires Chatter

No

## HTTP Methods

GET, POST

## Response Body for GET

[Action Plan Template Items](https://developer.salesforce.com/docs/industries/public-sector-dev/responses/connect-responses-action-plan-template-items.md)

## Request Parameters for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`shouldAllowOverride`|Boolean|Indicates whether the Action Plan to be created from the Action Plan Template overrides the default parameters of the template (`true`) or not (`false`).|Optional|57.0|

## Request Body for POST

[Action Plan Template Items Input](https://developer.salesforce.com/docs/industries/public-sector-dev/requests/connect-requests-action-plan-template-items-input.md)

## Response Body for POST

[Action Plan Output](https://developer.salesforce.com/docs/industries/public-sector-dev/responses/connect-responses-action-plan-output.md)

