---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8df2bf790d0e39176ac90d377dc1cf45d8ed4eba8c39abdb63dccff447209c42
title: Medication Statement Update Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-med-statement-update-output.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-med-statement-update-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2dd7ef450881c8c1f12885306d2fed4df31b7915877a962dc3c91159a1694e1c
products:
  - Health
---

# Medication Statement Update Output

Output representation of medication statement update request.

## JSON example


```nolang
{
  "code": "201",
  "errorCode": "",
  "errorMessage": "",
  "medicationStatementId": "0juRM00000000dDYAQ",
  "status": "Success"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`code`|String|The code of the medication statement update request.|Big, 55.0|55.0|
|`errorCode`|String|The code in case of failure.|Big, 55.0|55.0|
|`errorMessage`|String|The error message in case of failure.|Big, 55.0|55.0|
|`medicationStatementId`|String|The ID of the medication statement that is updated.|Big, 55.0|55.0|
|`status`|String|Indicates the status of the medicated statement update request.|Big, 55.0|55.0|

