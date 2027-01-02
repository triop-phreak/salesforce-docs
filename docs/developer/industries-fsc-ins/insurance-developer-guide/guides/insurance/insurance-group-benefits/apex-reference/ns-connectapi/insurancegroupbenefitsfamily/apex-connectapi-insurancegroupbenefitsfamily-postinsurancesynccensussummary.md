---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7dcffdbe77c31fb9365140ff1fa48e5d3e304f177a9fc72e0bcc117caa9e717d
title: postInsuranceSyncCensusSummary(groupCensusId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-postinsurancesynccensussummary.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancegroupbenefitsfamily-postinsurancesynccensussummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d72c7ae77dd060f2c5992a56b897413c63f1d173429a63909706b5b91a97841
products:
  - Insurance
---

# postInsuranceSyncCensusSummary(groupCensusId)

Synchronize and recalculate the summary data for a group census.

## API Version

65.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsuranceCensusSummarySyncOutputRepresentation postInsuranceSyncCensusSummary(ConnectApi.InsuranceCensusSummarySyncInputRepresentation censusSummarySyncInputParam, String groupCensusId)`

## Parameters

**_groupCensusId_**

- Type: String
- ID of the group census to synchronize.

## Return Value

Type: [ `ConnectApi.InsuranceCensusSummarySyncOutputRepresentation` ](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-insurance-census-summary-sync.md)

## Example

Here's an example of how to invoke the Insurance Sync Census Summary API from Apex code.



```apex
// Census Summary Sync via Connect API (simple version)

// 1) Create the top-level input (no fields required)
ConnectApi.InsuranceCensusSummarySyncInputRepresentation input =
    new ConnectApi.InsuranceCensusSummarySyncInputRepresentation();

// 2) Execute the POST API with the Group Census Id
String groupCensusId = '0rfxx000000000RAAQ';

try {
    ConnectApi.InsuranceCensusSummarySyncOutputRepresentation result =
        ConnectApi.InsuranceGroupBenefitsFamily.postInsuranceSyncCensusSummary(input, groupCensusId);

    System.debug('Census Summary Sync result: ' + JSON.serializePretty(result));
} catch (Exception e) {
    System.debug('Error during Census Summary Sync: ' + e.getMessage());
}

```
