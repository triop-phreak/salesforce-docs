---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48a446dce242d100a4206372d29fce0bbf8e0c44f0e05e32384dc4234bbdab16
title: mapCensusFields(censusId, groupCensusFieldMappingInputRepresentation)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-mapcensusfields.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancegroupbenefitsfamily-mapcensusfields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e749cc8a6bb21b9191c74465427caa554281afd66ac0d87845b1e4bfd0431502
products:
  - Insurance
---

# mapCensusFields(censusId, groupCensusFieldMappingInputRepresentation)

Map fields on an existing group census to the corresponding quote or contract records without creating new records. Use this method to remap references from quote records to contract records, or from contract records back to quote records, for example after a quote is converted to a contract.

## API Version

68.0

## Requires Chatter

No

## Signature

`public static ConnectApi.GroupCensusFieldMappingRepresentation mapCensusFields(String censusId, ConnectApi.GroupCensusFieldMappingInputRepresentation groupCensusFieldMappingInputRepresentation)`


## Parameters

**_censusId_**

- Type: String
- ID of the group census whose fields are mapped in place.

**_groupCensusFieldMappingInputRepresentation_**

- Type: [ `ConnectApi.GroupCensusFieldMappingInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-group-census-field-mapping.md)
- Filters and reference mapping rules that remap fields on the existing group census in place, without creating new records.

## Return Value

Type: [ `ConnectApi.GroupCensusFieldMappingRepresentation` ](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-group-census-field-mapping.md)

## Usage

Use this method to remap fields on an existing group census in place. Specify the census in `censusId`. All properties on the input representation are optional.

To process only the member plans that belong to a quote, set `quoteId` on `memberPlanFilter`. Set exactly one mapping direction on `memberPlanReferenceMapping`: use `contractId` to remap quote line items to contract group plans, or `quoteId` to remap contract group plans back to quote line items. Don't set both.

The method runs asynchronously and doesn't create new census records. Use the `requestId` in the response to track the job. Errors that occur while validating or scheduling the job are in the `errors` property.

## Example

This example remaps quote line item references to the matching contract group plans. The `groupCensusFilters` block is optional and limits processing to member plans of one quote. Set exactly one of `contractId` or `quoteId` on `memberPlanReferenceMapping` to choose the mapping direction.



```apex
// Remap quote line item references to the matching contract group plans.

final String CENSUS_ID = '0rfxx000000022IAAQ';
final String TARGET_CONTRACT_ID = '800xx000000gVN3AAM';
final String SOURCE_QUOTE_ID = '0Q0xx0000004C92CAE';

// Optional: limit processing to the member plans of one quote.
ConnectApi.MemberPlanFilterInputRepresentation memberPlanFilter =
    new ConnectApi.MemberPlanFilterInputRepresentation();
memberPlanFilter.quoteId = SOURCE_QUOTE_ID;

ConnectApi.GroupCensusFiltersInputRepresentation groupCensusFilters =
    new ConnectApi.GroupCensusFiltersInputRepresentation();
groupCensusFilters.memberPlanFilter = memberPlanFilter;

// Required: exactly one of contractId / quoteId sets the mapping direction.
ConnectApi.MemberPlanReferenceMappingInputRepresentation memberPlanReferenceMapping =
    new ConnectApi.MemberPlanReferenceMappingInputRepresentation();
memberPlanReferenceMapping.contractId = TARGET_CONTRACT_ID;

ConnectApi.GroupCensusReferenceMappingsInputRepresentation groupCensusReferenceMappings =
    new ConnectApi.GroupCensusReferenceMappingsInputRepresentation();
groupCensusReferenceMappings.memberPlanReferenceMapping = memberPlanReferenceMapping;

ConnectApi.GroupCensusFieldMappingInputRepresentation input =
    new ConnectApi.GroupCensusFieldMappingInputRepresentation();
input.groupCensusFilters = groupCensusFilters;
input.groupCensusReferenceMappings = groupCensusReferenceMappings;

try {
    ConnectApi.GroupCensusFieldMappingRepresentation result =
        ConnectApi.GroupBenefitsApi.mapCensusFields(CENSUS_ID, input);

    System.debug('requestId: ' + result.requestId);
    System.debug('errors: ' + result.errors);
} catch (Exception e) {
    System.debug('Error while mapping group census fields: ' + e.getMessage());
}

```

This example uses the reverse direction. Set `quoteId` and omit `contractId` on `memberPlanReferenceMapping` to remap contract group plan references back to the matching quote line items.



```apex
// Remap contract group plan references back to the matching quote line items.

final String CENSUS_ID = '0rfxx000000022IAAQ';
final String TARGET_QUOTE_ID = '0Q0xx0000004C92CAE';

ConnectApi.MemberPlanReferenceMappingInputRepresentation memberPlanReferenceMapping =
    new ConnectApi.MemberPlanReferenceMappingInputRepresentation();
memberPlanReferenceMapping.quoteId = TARGET_QUOTE_ID;   // exactly one direction; do not also set contractId

ConnectApi.GroupCensusReferenceMappingsInputRepresentation groupCensusReferenceMappings =
    new ConnectApi.GroupCensusReferenceMappingsInputRepresentation();
groupCensusReferenceMappings.memberPlanReferenceMapping = memberPlanReferenceMapping;

ConnectApi.GroupCensusFieldMappingInputRepresentation input =
    new ConnectApi.GroupCensusFieldMappingInputRepresentation();
input.groupCensusReferenceMappings = groupCensusReferenceMappings;

try {
    ConnectApi.GroupCensusFieldMappingRepresentation result =
        ConnectApi.GroupBenefitsApi.mapCensusFields(CENSUS_ID, input);

    System.debug('requestId: ' + result.requestId);
    System.debug('errors: ' + result.errors);
} catch (Exception e) {
    System.debug('Error while mapping group census fields: ' + e.getMessage());
}

```
