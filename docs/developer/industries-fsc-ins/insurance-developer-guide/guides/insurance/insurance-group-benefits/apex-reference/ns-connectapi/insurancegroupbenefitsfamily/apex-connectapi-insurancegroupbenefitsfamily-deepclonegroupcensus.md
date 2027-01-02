---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 989687d4fa03caf37c4bc2cbde479f0aecf3d5f016da90c1545790ac35213a97
title: deepCloneGroupCensus(groupCensusDeepCloneInputRepresentation, censusId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-deepclonegroupcensus.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancegroupbenefitsfamily-deepclonegroupcensus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27edcf30efc46070ad17e9c49ca69e179fc9375cf9d3435d13deb09aa8d7da9e
products:
  - Insurance
---

# deepCloneGroupCensus(groupCensusDeepCloneInputRepresentation, censusId)

Clone a group census and its hierarchy, including members, member plans, and plan attributes. Use this method to copy quoting-phase census data into an enrollment-type census, apply field-level overrides, and optionally filter or remap member plan references.

## API Version

68.0

## Requires Chatter

No

## Signature

`public static ConnectApi.GroupCensusDeepCloneRepresentation deepCloneGroupCensus(ConnectApi.GroupCensusDeepCloneInputRepresentation groupCensusDeepCloneInputRepresentation, String censusId)`


## Parameters

**_groupCensusDeepCloneInputRepresentation_**

- Type: [ `ConnectApi.GroupCensusDeepCloneInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-group-census-deep-clone.md)
- Details of the clone operation, including optional filters, reference mappings, field overrides, and a custom context definition.

**_censusId_**

- Type: String
- ID of the source group census to clone.

## Return Value

Type: [ `ConnectApi.GroupCensusDeepCloneRepresentation` ](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-group-census-deep-clone.md)

## Usage

Use this method to clone a group census and its hierarchy, including members, member plans, and plan attributes. Specify the source census in `censusId`. All properties on the input representation are optional.

To clone only the member plans that belong to a quote, set `quoteId` on `memberPlanFilter`. To remap those plans from quote line items to contract group plans, set `contractId` on `memberPlanReferenceMapping`. To stamp new field values on the cloned census, put field API names and values in `targetGroupCensusOverrides`.

To clone the full hierarchy with no filters, mappings, or overrides, pass an empty input representation. The method runs asynchronously. Use the `requestId` in the response to track the job. Errors that occur while validating or scheduling the job are in the `errors` property.

## Example

This is an example to clone a group census from Apex code. It limits the clone to member plans on a specified quote, remaps those quote line item references to contract group plans, and stamps name and status values on the target census.



```apex
// Clone a group census hierarchy, optionally filtering member plans,
// remapping references, and stamping field values on the target census.

final String CENSUS_ID = '0rfxx000000022IAAQ';
final String SOURCE_QUOTE_ID = '0Q0xx0000004C92CAE';
final String TARGET_CONTRACT_ID = '800xx000000gVN3AAM';

// Optional: scope the clone to one quote's member plans.
ConnectApi.MemberPlanFilterInputRepresentation memberPlanFilter =
    new ConnectApi.MemberPlanFilterInputRepresentation();
memberPlanFilter.quoteId = SOURCE_QUOTE_ID;

ConnectApi.GroupCensusFiltersInputRepresentation groupCensusFilters =
    new ConnectApi.GroupCensusFiltersInputRepresentation();
groupCensusFilters.memberPlanFilter = memberPlanFilter;

// Optional: remap quote line items to contract group plans.
// Provide exactly the direction you want.
ConnectApi.MemberPlanReferenceMappingInputRepresentation memberPlanReferenceMapping =
    new ConnectApi.MemberPlanReferenceMappingInputRepresentation();
memberPlanReferenceMapping.contractId = TARGET_CONTRACT_ID;

ConnectApi.GroupCensusReferenceMappingsInputRepresentation groupCensusReferenceMappings =
    new ConnectApi.GroupCensusReferenceMappingsInputRepresentation();
groupCensusReferenceMappings.memberPlanReferenceMapping = memberPlanReferenceMapping;

ConnectApi.GroupCensusDeepCloneInputRepresentation input =
    new ConnectApi.GroupCensusDeepCloneInputRepresentation();
input.groupCensusFilters = groupCensusFilters;
input.groupCensusReferenceMappings = groupCensusReferenceMappings;
input.targetGroupCensusOverrides = new Map<String, Object>{
    'Name' => 'Apex DeepClone Census',
    'Status' => 'Draft'
};
// input.contextDefId = 'My_Custom_DeepClone_ContextDef';   // optional

try {
    ConnectApi.GroupCensusDeepCloneRepresentation result =
        ConnectApi.GroupBenefitsApi.deepCloneGroupCensus(input, CENSUS_ID);

    System.debug('requestId: ' + result.requestId);
    System.debug('errors: ' + result.errors);
} catch (Exception e) {
    System.debug('Error while cloning the group census: ' + e.getMessage());
}

```

This example clones the full hierarchy with no filters, mappings, or overrides.



```apex
// Clone the full census hierarchy with no filters, mappings, or overrides.

final String CENSUS_ID = '0rfxx000000022IAAQ';

ConnectApi.GroupCensusDeepCloneInputRepresentation input =
    new ConnectApi.GroupCensusDeepCloneInputRepresentation();

try {
    ConnectApi.GroupCensusDeepCloneRepresentation result =
        ConnectApi.GroupBenefitsApi.deepCloneGroupCensus(input, CENSUS_ID);

    System.debug('requestId: ' + result.requestId);
    System.debug('errors: ' + result.errors);
} catch (Exception e) {
    System.debug('Error while cloning the group census: ' + e.getMessage());
}

```
