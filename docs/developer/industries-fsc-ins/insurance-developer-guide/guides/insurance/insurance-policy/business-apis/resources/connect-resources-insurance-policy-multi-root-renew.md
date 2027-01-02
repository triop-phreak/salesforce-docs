---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94029805dc1e3108ee63297169eb71323476636b6b4eb2779d1acc17c1ef9a2f
title: Multi-Root Policy Renewal (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/resources/connect-resources-insurance-policy-multi-root-renew.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-policy-multi-root-renew.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8e2d5120177b8b26bc5102db45d24825c97d5e68e116affd5685e4b7fac88ea
products:
  - Insurance
---

# Multi-Root Policy Renewal (POST)

Asynchronously renew a multi-root insurance policy, create renewed records for the parent policy and the associated child policies.

If you want to calculate billing during multi-root insurance policy renewal process, specify `billingRecord` details in the API request, and make sure that Career Billing is enabled in your org.

## Resource

`{policyId}` is a placeholder.


```nolang
/connect/insurance/policies/{policyId}/multi-root/renew
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/policies/0YTxx00000000WHGAY/multi-root/renew
```

## Available Version

66.0

## HTTP Methods

POST

## Path Parameter for POST

|Parameter Name|Type|Description|Required or Optional|
|--------------|----|-----------|--------------------|
|`policyId`|String|ID of the policy that must be renewed along with its associated child policies.|Required|

## Request Body for POST


[Renew Policy Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-renew-policy-input.md)

## Response Body for POST

[Multi-Root Policy Asynchronous Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-policy-async.md)

