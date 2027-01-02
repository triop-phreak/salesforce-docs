---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15fc4d6885295626356bd68f2668909fbaf2f3784ca431013e22149acc6e47d8
title: Verified Result Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-verified-result-input.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-verified-result-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65ed44991a2a69380a93260e9c62cf0131d923d3f31b0a58d2bee75457f2ea50
products:
  - Health
---

# Verified Result Input

Input representation of the verifier result.

## Root XML tag

`<verifiedResult>`

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`optionalVerifiers`|[Verifier Input](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-verifier-input.md)[]|List of optional verifiers.|Optional<br/>Note: This field is required, if you don’t specify required verifiers.|54.0|
|`requiredVerifiers`|[Verifier Input](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-verifier-input.md)[]|List of required verifiers.|Optional<br/>Note: This field is required, if you don’t specify optional verifiers.|54.0|

