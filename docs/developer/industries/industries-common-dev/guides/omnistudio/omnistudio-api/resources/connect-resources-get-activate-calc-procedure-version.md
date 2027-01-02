---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b004a4ffec270c461ae8b7030c576ba2553add1c18d5ef3e622eec87f21c0259
title: Calculation Procedure Version Definition (Activate, Get)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/resources/connect-resources-get-activate-calc-procedure-version.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-get-activate-calc-procedure-version.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37b98dbbabe52f5f57545ae675af92829c779bbe37b57edc01d64dab6702d821
products:
  - Industry Solutions
---

# Calculation Procedure Version Definition (Activate, Get)

Retrieve the definition of an expression set (also known as calculation procedure) version record. Activate an expression set version record.

## Resource



```nolang
/connect/omnistudio/evaluation-services/version-definitions/${id}
```

## Example



```nolang
/services/data/v53.0/connect/omnistudio/evaluation-services/
version-definitions/0lIxx000000001dEAA
```

## Available Version

53.0

## Requires Chatter

No

## HTTP Methods

GET, PATCH

## Response Body for GET

[Calculation Procedure Version Definition Output](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-calculation-procedure-version-definition-output.md)

## Response Body for PATCH

[Calculation Procedure Activation Output](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-calculation-procedure-activation-output.md)
