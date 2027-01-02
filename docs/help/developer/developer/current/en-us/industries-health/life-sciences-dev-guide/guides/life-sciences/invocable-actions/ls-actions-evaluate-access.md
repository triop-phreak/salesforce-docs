---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2861f0f4443c5f33543caae3c78591dafb96b518e5abca712b5f7f665dc0903d
title: Evaluate Access Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/invocable-actions/ls-actions-evaluate-access.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/ls-actions-evaluate-access.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15ce9cb831d262492f0497cf34397f991b2b28fd7c1ec943a6e850f5043b3622
products:
  - Life Sciences
---

# Evaluate Access Action

Evaluates a specified access check (user permission) against the current security context and returns whether the running user has the requested permission.

This action is available in API version 68.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/evaluateAccess`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: GET

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`type`|String|Required<br/>The type of access check to evaluate. Supported value: `UserPermission`.|
|`name`|String|Required<br/>The API name of the access check setting to evaluate.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`isEnabled`|Boolean|Indicates whether the access check evaluates to true for the current security context.|

## Example

Sample Request


```nolang
{
          "inputs": [
          {
          "type": "UserPermission",
          "name": "SkipLifeSciencesTriggerHandlers"
          }
          ]
          }
        
```

Sample Response


```nolang
[
          {
          "actionName": "evaluateAccess",
          "errors": null,
          "isSuccess": true,
          "outputValues": {
          "isEnabled": true
          }
          }
          ]
        
```

