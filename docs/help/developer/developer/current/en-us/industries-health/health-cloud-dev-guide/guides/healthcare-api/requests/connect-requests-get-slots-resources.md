---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e729eac54c1e6089ccb61c8486e1cc50703c6b4bb679a8c468a901f0a9b6993
title: Resources Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-get-slots-resources.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-get-slots-resources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 081f2fdf83629e1cfdd2f1760e24b6314167f6027f780fee530475c0e60d8596
products:
  - Health
---

# Resources Input

Input representation for getting appointment slot resources.

## JSON Example


```json

                                {
  "resources": [
    {
      "resourceId": "string",
      "serviceTerritoryId": "003xx000000Y4xxYCD",
      "serviceResourceId": "c51xx000000B1xxBCI",
      "assetCategory": "string",
      "serviceTypes": "Provider"
    }
  ]
}                        
```

## Properties

|Property Name|Type|Description|Required or Optional|available version|
|-------------|----|-----------|--------------------|-----------------|
|`resource​Id`|String|ID of the Healthcare Practitioner Facility for Provider and Asset ID for the Asset.|Optional|65.0|
|`service​Territory​Id`|String|ID of the Service Territory.|Optional|65.0|
|`service​Resource​Id`|String|ID of the service resource.|Optional|65.0|
|`assest​Category`|String|Asset category of the resource.|Optional|65.0|
|`resource​Type`|String|Type of the resource. Possible values are:<ul><li>`provider​`</li><li>`device​`</li></ul>|Optional|65.0|

