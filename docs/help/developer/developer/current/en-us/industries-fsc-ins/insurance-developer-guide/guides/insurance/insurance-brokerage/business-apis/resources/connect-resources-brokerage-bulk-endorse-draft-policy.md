---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9bd4f1939121d45b83cfca262e6d43f5c08854de2358629bc0a53935ec407e91
title: Bulk Endorse Draft Policy (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/resources/connect-resources-brokerage-bulk-endorse-draft-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-brokerage-bulk-endorse-draft-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7684f159645d2124ec783af1b2c03c5bd225eae60932502bee2633824e4f7391
products:
  - Insurance
---

# Bulk Endorse Draft Policy (POST)

Create endorsement drafts in bulk for the specified insurance policies. You can modify the drafts until you endorse the policies using the Bulk Endorse Policy API. After you endorse the policies, you can't make any further changes.

## Resource


```nolang
/connect/insurance/brokerage/policies/bulk-endorse-draft
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/brokerage/policies/bulk-endorse-draft
```

## Available Version

67.0

## HTTP Methods

POST

## Request Body for POST


[Insurance Policy Bulk Field Map Input Representation](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-policy-bulk-field-map-input.md)

## Response Body for POST

[Insurance Policy Bulk Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-policy-bulk-output.md)

