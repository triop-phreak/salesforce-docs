---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2bff8b3b91a3144c08c5f2c107a1654ef1b769b8ea60451a1163db48b9f4d03
title: Calculation Procedure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/resources/connect-resources-calculation-procedure.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-calculation-procedure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ff41b0a2f6c979c54b5c12c257173d74d98cfafdee1e1f44864baa834d05bd8
products:
  - Industry Solutions
---

# Calculation Procedure

Retrieve the details for a given expression set (also known as calculation procedure) record.

**note:** This API has been deprecated as of API version 55.0. In API version 55.0 and later, use the new [Business APIs in Business Rules Engine](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/business_rules_engine_connect_apis.htm).

## Resource



```nolang
/connect/omnistudio/evaluation-services/${id}
```

## Example



```nolang
/services/data/v53.0/connect/omnistudio/evaluation-services/0k0x000000000BQAAY
```

## Available Version

53.0

## Requires Chatter

No

## HTTP Methods

GET

## Response Body for GET

[Calculation Procedure Detail Output](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-calculation-procedure-detail-output.md)
