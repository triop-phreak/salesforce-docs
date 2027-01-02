---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20ad963325948393611703bd4ce27ec265aa74d4457760031d548357561e1300
title: Programs Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/business-apis/responses/connect-responses-programs-output.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/connect-responses-programs-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa30786832e30766075b3e964b236d1e50461bb55e370113ee6de503030520d0
products:
  - Energy and Utilities
---

# Programs Response

Review the response payload that returns the list of programs and each program's related application status details.

## JSON Example


```nolang

{
  "programs": [
    {
      "programId": "a1Bxx0000008abcEAA",
      "name": "Residential Heat Pump Rebate",
      "applicationStatus": "Submitted"
    }
  ]
}
            
```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`programs`|[Program Details[]](connect-responses-program-output.md)|Collection of programs with summary details and application status information.|Optional|60.0|

