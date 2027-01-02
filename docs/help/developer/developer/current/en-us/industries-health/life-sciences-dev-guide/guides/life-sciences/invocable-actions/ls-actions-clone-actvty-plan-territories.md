---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6092cd6010bf9f38535f5ef9943b4bdaf0d2dc2c106d91c21bb0b04463edab37
title: Clone Activity Plan And Territories Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/invocable-actions/ls-actions-clone-actvty-plan-territories.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/ls-actions-clone-actvty-plan-territories.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0f7221d436af3be569174efb43a5177d293564023caa42661dc22ab2f9aed8f
products:
  - Life Sciences
---

# Clone Activity Plan And Territories Action

Clones Activity Plan records and associates them with specified territories.

This action is available in API version 67.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/cloneActvtyPlanTerritories`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`activityPlanToTerritories`|List\<Apex>|Required<br/>A collection of Apex `crtActvtyPlan.ActivityPlanToTerritories` records, where each pair contains a source Activity Plan ID and its associated territory IDs.|
|`timePeriodId`|String|Required<br/>The ID of the time period to assign to each newly created Activity Plan record.|
|`activityPlanPrefix`|String|Required<br/>The base name prefix for the new Activity Plan records. The territory name is appended to this prefix to form the final Activity Plan name.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`clonedActivityPlanIds`|List\<String>|A list of IDs for the Activity Plan records created during the clone operation.|

## Example

Sample Request


```nolang
{
          "inputs": [
          {
          "activityPlanToTerritories": [
          {
          "activityPlanId": "1APxx0000004C92GAE",
          "territoryIds": [
          "0TTxx0000001A23GBF",
          "0TTxx0000001A24GBF"
          ]
          }
          ],
          "timePeriodId": "0TPxx0000003B11GAE",
          "activityPlanPrefix": "FY26_Territory_Plan"
          }
          ]
          }
        
```

Sample Response


```nolang
[
          {
          "actionResult": {
          "outputValues": {
          "clonedActivityPlanIds": [
          "1APxx0000004C95GAE",
          "1APxx0000004C96GAE"
          ]
          },
          "isSuccess": true,
          "errors": []
          }
          }
          ]
        
```

