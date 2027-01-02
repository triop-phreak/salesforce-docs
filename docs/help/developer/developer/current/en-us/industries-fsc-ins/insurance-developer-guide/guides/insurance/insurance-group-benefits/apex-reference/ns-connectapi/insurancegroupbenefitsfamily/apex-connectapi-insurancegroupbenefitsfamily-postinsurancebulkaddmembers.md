---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8cc69e0b6ff09c8828b7577751a4ac6c694849533f126a2dff33b12a67455b89
title: postInsuranceBulkAddMembers(bulkCensusMgmtInputParam, groupCensusId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-postinsurancebulkaddmembers.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancegroupbenefitsfamily-postinsurancebulkaddmembers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be85976db12ce087b05f8e8520c78e8e1d3016d346d093c359b3f498746327ce
products:
  - Insurance
---

# postInsuranceBulkAddMembers(bulkCensusMgmtInputParam, groupCensusId)

Add or update group census member data in bulk.

## API Version

65.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsuranceBulkCensusMgmtOutputRepresentation postInsuranceBulkAddMembers(ConnectApi.InsuranceBulkCensusMgmtInputRepresentation bulkCensusMgmtInputParam, String groupCensusId)`

## Parameters

**_bulkCensusMgmtInputParam_**

- Type: [ `ConnectApi.InsuranceBulkCensusMgmtInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-insurance-bulk-census-mgmt.md)
- Input representation for the bulk census management process.

**_groupCensusId_**

- Type: String
- ID of the group census to process members for.

## Return Value

Type: [ `ConnectApi.InsuranceBulkCensusMgmtOutputRepresentation` ](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-insurance-bulk-census-mgmt.md)

## Usage

This method corresponds to the `/connect/insurance/census-management/group-censuses/groupCensusId/group-census-members/bulk-process` REST API endpoint.
