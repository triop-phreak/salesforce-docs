---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db7176352eddeda8dfea4838a6bf59b0dd382b37af238617bd984732fd51ccba
title: Referral Assignment Rules Context Definition (PUT)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-referral-assignment-rules-context-definition.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-referral-assignment-rules-context-definition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ee58dd1ea62cc8381aa23f1672a8ae30ec439f0a327afc41b5210c64416a02a
products:
  - Financial Services
---

# Referral Assignment Rules Context Definition (PUT)

Validate a context definition and save it as the referral assignment context. The context definition is saved only when it is active and contains a Referral node. If the selected context definition is incompatible with the existing assignment rules and one or more rules exist, the context definition is not saved. The response sets requiresRuleReset to true and ruleCount to the number of rules that a reset would delete. Send the request again with forceReset set to true to delete those rules and save the new context definition.

**Resource**


```nolang
/connect/referral-management/assignment-rules/context-definition
```

**Resource Example**

Replace {yourInstance} with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/referral-management/assignment-rules/context-definition
```

**Available Version:** 68.0

**Requires Chatter:** No

**HTTP Methods:** PUT

**Request Body for PUT:** [Referral Assignment Rules Context Definition Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/requests/connect-requests-referral-assignment-context-definition-input.md)

**Response Body for PUT:** [Referral Assignment Rules Context Definition Save](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-referral-assignment-context-definition-save.md)
