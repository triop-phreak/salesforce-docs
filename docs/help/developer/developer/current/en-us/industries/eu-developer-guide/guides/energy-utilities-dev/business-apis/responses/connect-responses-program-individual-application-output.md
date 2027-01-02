---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: abe999cf3ab9c510dfea94a58f2833edf5f8d9204102a339066d3eebae6b6284
title: Program Individual Applications Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/business-apis/responses/connect-responses-program-individual-application-output.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/connect-responses-program-individual-application-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eea0681149f8c16ed062f0ead27461f1f7856deedfd7eeab313820352825dc1d
products:
  - Energy and Utilities
---

# Program Individual Applications Response

Review aggregate and detailed program application results returned by the GET program applications endpoint.

## JSON Example


```nolang

{
  "aggregateByStatus": [
    {
      "status": "Submitted",
      "value": 12
    }
  ],
  "applications": [
    {
      "id": "a3Qxx0000001XYZEA2",
      "applicationName": "Home EV Charger Rebate",
      "status": "Submitted"
    }
  ],
  "totalCount": 12
}
            
```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`aggregateByStatus`|[Individual Application Status Details[]](connect-responses-individual-application-status-output.md)|Count of applications grouped by status.|Optional|60.0|
|`applications`|[Individual Application Response[]](connect-responses-individual-application-object-output.md)|Detailed list of individual applications.|Optional|60.0|
|`totalCount`|Integer|Total number of applications that match the query.|Optional|60.0|

