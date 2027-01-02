---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63ad68360e168d2daea73ec7f42830c381402db4791297a8210a677e0b5fcae9
title: Regulatory Transaction Fee Recompute Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/requests/connect-requests-rtf-recompute-refund-input.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-rtf-recompute-refund-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3cc7568b6acc57af1fc5a9ea5ef933f96a2f91089ec45339ccae5d4ce0cf0eac
products:
  - Public Sector
---

# Regulatory Transaction Fee Recompute Input

Input representation for the Regulatory Transaction Fee recompute or refund request.

## Format

JSON

## JSON Example


```nolang
{
  "adjustmentAmount": -5.1,
  "dueDate": "2025-12-25"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`adjustmentAmount`|Double|The amount used for adjustment. Use a positive value to add fees or a negative value to process a refund.|Required|66.0|
|`dueDate`|Date|The due date of the newly created Regulatory Transaction Fee and the related invoice.|Required|66.0|

