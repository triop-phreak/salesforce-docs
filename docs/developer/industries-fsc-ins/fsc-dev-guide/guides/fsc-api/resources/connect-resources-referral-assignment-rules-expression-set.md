---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9591315ac0db098576b975b6353492ed40e0610dc5c5bcba07cc9718f36d7c4
title: Referral Assignment Rules Expression Set (PUT)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-referral-assignment-rules-expression-set.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-referral-assignment-rules-expression-set.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7878e1106e956013f36b3e88e20f1a2acf62daea20d4310cc7367bb6ccd9ebb
products:
  - Financial Services
---

# Referral Assignment Rules Expression Set (PUT)

Validate an expression set and save it as the referral assignment expression set. The expression set is saved only when its ID is valid.

**Resource**


```nolang
/connect/referral-management/assignment-rules/expression-set
```

**Resource Example**

Replace {yourInstance} with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/referral-management/assignment-rules/expression-set
```

**Available Version:** 68.0

**Requires Chatter:** No

**HTTP Methods:** PUT

**Request Body for PUT:** [Referral Assignment Rules Expression Set Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/requests/connect-requests-referral-assignment-expression-set-input.md)

**Response Body for PUT:** [Referral Assignment Rules Expression Set Save](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-referral-assignment-expression-set-save.md)