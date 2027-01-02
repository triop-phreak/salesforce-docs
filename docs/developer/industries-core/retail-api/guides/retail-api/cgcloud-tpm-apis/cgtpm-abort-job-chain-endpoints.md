---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2d0f4b635b1a367104e7d3986ac7ded7845676a4ff29cce0f94e647f4a66454
title: Abort Endpoint Configuration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-tpm-apis/cgtpm-abort-job-chain-endpoints.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cgtpm-abort-job-chain-endpoints.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dce74d515bbd7decda2b363b0df64f7aaab412c7d1168e64123de97f98fcae35
products:
  - Consumer Goods
---

# Abort Endpoint Configuration

Review the endpoint records that route the abort requests.

Two `Off_Platform_Endpoint_Map__mdt` records route the abort requests. The managed package includes both records, so you don't need to set any URLs. Both records are protected.

|Developer Name|HTTP Method|Path|Service|Target Tenant Selection Mode|
|--------------|-----------|----|-------|----------------------------|
|`JOBCHAINWORKER_ABORT_GET_JOB_ID`|`GET`|`/jobchainworker/job`|`tpm`|`SalesOrgSubstrate`|
|`JOBCHAINWORKER_ABORT_DELETE_JOB`|`DELETE`|`/jobchainworker/job/:k8sjobid`|`tpm`|`SalesOrgSubstrate`|

The paths do not contain a version. The managed package adds the version when it sends the request.

The `SalesOrgSubstrate` mode finds the target tenant from the sales org that you pass to `OffPlatformCallout`. For this reason, the sales org is required.

The `:k8sjobid` variable in the delete path must match the key in the map that you pass to `execute()`.

