---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77b29a3491829b6bd497a9763246aa0ddb639ec6f01ea6e237831d3e0f810f93
title: Cancel Insurance Policy (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/resources/connect-resources-cancel-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-cancel-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 650432f62271d0f9352557b078fd713de05d3501858587c1402c1a136e1f4691
products:
  - Insurance
---

# Cancel Insurance Policy (POST)

Cancel an insurance policy version. You can advance the cancellation date within the policy term, but you can’t postpone the cancellation.

## Resource

`{policyId}` is a placeholder.


```nolang
/connect/insurance/policies/{policyId}/cancel
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/policies/0YTxx000000006TGAQ/cancel
            
```

## Available Version

63.0

## HTTP Methods

POST

## Request Body for POST


[Cancel Policy Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-cancel-policy-input.md)

## Response Body for POST

[Cancel Policy](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-cancel-policy-output.md)

