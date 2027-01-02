---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d1311729027e9288329ad51dc7296f7379e6c9e80b271e57e3ca0ba9576fc8b
title: Save Transformed Records Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-save-transformed-records-input.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-save-transformed-records-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f84db581c121817b4af7bfbf7cf122b201406a5436a93015077b36b3e8fa14c
products:
  - Health
---

# Save Transformed Records Input

Input configuration parameters carrying verified hierarchical node data rows to commit.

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

