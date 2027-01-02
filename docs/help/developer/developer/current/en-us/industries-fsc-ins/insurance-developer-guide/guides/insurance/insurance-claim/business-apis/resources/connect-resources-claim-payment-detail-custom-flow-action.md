---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7034923201f411bd984bb3dda32b8895ea16935bc3ca53d329d00ed38d3eeec
title: Claim Payment Detail Custom Flow Action (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/resources/connect-resources-claim-payment-detail-custom-flow-action.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-claim-payment-detail-custom-flow-action.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4027f7d8407baf87ddc944a01933ba50aa3323960f0c475fde986abf9da8d06
products:
  - Insurance
---

# Claim Payment Detail Custom Flow Action (GET)

Get the custom flow actions that are configured for claim coverage payment detail statuses, and check whether the current user can run each flow.

The API retrieves flows based on the payment status mappings. You don't need to provide flow IDs. The API returns a flow's API name and label only if the current user has permission to run it. Deleted flows and flows without an active version are included in the response with `canRun` set to `false`.

## Special Access Rules

The org access check is `IndustriesInsurance.orgHasClaimMgmtV2`. The user access check is `userHasClaimMgmtV2`. Portal users can call this resource. Permission to read FlowRecord is not required. The server reads the configured flows in system mode and returns only flows an admin configured in the payment status mappings.

**Resource**


```nolang
/connect/insurance/claims/payment-details/custom-flow-actions
```

**Resource Example**

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/claims/payment-details/custom-flow-actions
```

**Available Version:** 68.0

**Requires Chatter:** No

**HTTP Methods:** GET



**Response Body for GET:** [Claim Payment Detail Custom Flow Action](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-payment-detail-custom-flow-actions.md)
