---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d9b0fee08d64414ec4323303f2ebca4eccb9ca1b2e607e7836dc3562931731a
title: Insurance Policy Limit Current Standings (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/resources/connect-resources-calculate-policy-limit-standings.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-calculate-policy-limit-standings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db388d0335dd641cbd7c3c217cd947a3330403f68df1b978339324cb7c17fffd
products:
  - Insurance
---

# Insurance Policy Limit Current Standings (POST)

Get the calculated current standings (consumption status) for all applicable insurance policy limits. This API retrieves standings based on the policy, claim, claim coverage as well as policy coverage, insurance policy participant, and insurance policy asset.

This API accepts only one ID per request, either `policyId` or `claimId`.

## Resource


```nolang
/connect/insurance/policy-limit/calculate-standings
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/policy-limit/calculate-standings
```

## Available Version

65.0

## HTTP Methods

POST

## Request Body for POST


[Insurance Policy Limit Current Standings Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-ins-policy-lmt-current-standings-input.md)

## Response Body for POST

[Insurance Policy Limit Current Standings Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-ins-policy-lmt-calc-standing.md)

