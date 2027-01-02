---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1fc34fa2160b985dccc34a3d40cece8696ecbf7fbdd7ac54d0146f0557573c31
title: Save Transformed Records (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/connect-resources-save-transformed-records.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-save-transformed-records.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5598530980de0ad5e781459eb7e155b275bc08720b800970e85796b603d1cadc
products:
  - Health
---

# Save Transformed Records (POST)

Synchronously commits structured object tree models directly to core database layers.

## Resource


```nolang
/connect/document-ai-automation/actions/save
```

## Available Version

68.0

## HTTP Methods

POST

## JSON example


```nolang
{
  "transformedData": {
    "version": "V1",
    "data": [...]
  }
}

```

## Properties

|Property Name|Type|Description|Required|
|-------------|----|-----------|--------|
|`transformedData`|Object|The final structured representation of the target objects context graph hierarchy.|Required|

## Response Body for POST

[Save Transformed Records](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/responses/connect-responses-save-transformed-data-output.md)

