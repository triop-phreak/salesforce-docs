---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 191d72a8ae74e57ea7ef0707b5eb6111c365ab613232b69675e1f5c6a8e37f6b
title: Preview Policy Premium (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/resources/connect-resources-brokerage-policy-premium-preview.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-brokerage-policy-premium-preview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0969e39e5b3bebda26a86eddd5df10ec9ad55be804f5c6b0de6a5b4dc208fe5b
products:
  - Insurance
---

# Preview Policy Premium (POST)

Preview prorated and rolled-up premium amounts for draft insurance policy hierarchy without creating or updating the changes.

Use this resource when you want to preview the premium on a policy or any child objects before issuing the policy. The API prorates and rolls up amounts in memory for the requested hierarchy nodes and returns the results. It doesn’t write roll-up fields, create insurance policy transactions, or trigger billing. Omit `references` to preview premium amounts only for the root policy. This API supports up to 2000 reference record IDs.

## Resource

`{policyId}` is a placeholder.


```nolang
/connect/insurance/brokerage/policies/{policyId}/premium-preview
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/brokerage/policies/0YTxx000000004rGAA/premium-preview
```

## Available Version

68.0

## HTTP Methods

POST

## Path Parameter for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`policyId`|String|ID of the insurance policy to preview premiums for. The key prefix is `0YT`.|Required|68.0|

## Request Body for POST


[Premium Preview Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-premium-preview-input.md)

## Response Body for POST

[Premium Preview Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-premium-preview.md)

