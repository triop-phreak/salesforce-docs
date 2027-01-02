---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4be9c021b93944b0ef21dc8044f5baabf827c05ca9933c0c3054997e8695c100
title: CRDMetricData
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-fhir/map-fhir-crdmetricdata.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/map-fhir-crdmetricdata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 775c2b2eaae1d4ad222d215eaf8a24eee0449cff4538bb5fa183160284a84fc1
products:
  - Health
---

# CRDMetricData

The CRDMetricData FHIR resource maps to the ServiceInformationRequest, ServiceInfoRequestDetail, ServiceInfoResponseCoverage, SvcInfoRespCoverageDetail,ServiceInfoResponseAction ServiceInfoRespSuggestion, ServiceInfoRespOvrideOptobjects.

## FHIR V4.0 - Coverage Requirement Discovery Data Model Mapping

Here’s how the fields defined by FHIR for [CRDMetricData](https://build.fhir.org/ig/HL7/davinci-crd/StructureDefinition-CRDMetricData.html) and the [CDS hooks specifications](https://cds-hooks.hl7.org/2.0/) map to the fields in Salesforce.

|CRDMetricdata element|Salesforce Field|Type|Salesforce Cardinality|Notes|
|---------------------|----------------|----|:--------------------:|-----|
|`source`|`ServiceInformationRequest.SourceType`|Picklist|1.1|N/A|
|`hookInstance`|`ServiceInformationRequest.SvcRqstInvocationIdentifier`|Text|1.1|N/A|
|`hookType`|`ServiceInformationRequest.ServiceType`|Picklist|1.1|N/A|
|`providerId`|`ServiceInformationRequest.RequesterStandardIdentifier`|Lookup: Identifier|1.1|N/A|
|`groupId`|`ServiceInformationRequest.RequesterOrgStdIdentifier`|Lookup: Identifier|1.1|N/A|
|`payerId`|`ServiceInformationRequest.RecipientOrgIdentifier`|Lookup: Identifier|1.1|N/A|
|`requestTime`|`ServiceInformationRequest.RequestDateTime`|DateTime|1.1|N/A|
|`responseTime`|`ServiceInformationRequest.ResponseDateTime`|DateTime|0.1|N/A|
|`httpResponse`|`ServiceInformationRequest.ResponseCode`|Integer|1.1|N/A|
|`issue`|`ServiceInfoRequestDetail.DetailType`|Picklist|0.M|Select Issue as the picklist value in DetailType.|
|`issue.code`|`ServiceInfoRequestDetail.DetailCodeType`|Picklist|1.1|N/A|
|`issue.details`|`ServiceInfoRequestDetail.DetailCode`|Lookup: Code Set, Code Set Bundle|0.1|N/A|
|`tokenUse`|`ServiceInformationRequest.AccessTokenUsageStatus`|Picklist|0.1|N/A|
|`orderDetail`|`ServiceInfoRequestDetail.DetailType`|Picklist|0.M|Select Order Detail as the picklist value in DetailType.|
|`Card.summary`|`ServiceInformationResponse.Summary`|Text|0.1|CDS specifications of `Card`attributes.|
|`Card.uuid`|`ServiceInformationResponse.Identifier`|Text|0.1|CDS specifications of `Card`attributes.|
|`Card.detail`|`ServiceInformationResponse.AdditionalNote`|String Plus Clob|0.1|CDS specifications of `Card`attributes.|
|`Card.indicator`|`ServiceInformationResponse.UrgencyIndicator`|Picklist|0.1|CDS specifications of `Card`attributes.|
|`Card.selectionBehavior`|`ServiceInformationResponse.SuggestionSelectionType`|Picklist|0.1|CDS specifications of `Card`attributes.|
|`Card.suggestions`|`ServiceInfoRespSuggestion`|Object|0.1|CDS specifications of `Card`attributes.|
|`Suggestion. label`|`ServiceInfoRespSuggestion.Name`|Text|1.1|CDS specifications of `Suggestion`attributes.|
|`Suggestion.uuid`|`ServiceInfoRespSuggestion.Identifier`|Text|0.1|CDS specifications of `Suggestion`attributes.|
|`Suggestion.isRecommended`|`ServiceInfoRespSuggestion.IsHighlyRecommended`|Boolean|0.1|CDS specifications of `Suggestion`attributes.|
|`Suggestion.action`|`ServiceInfoResponseAction`|Object|0.1|CDS specifications of `Suggestion`attributes.|
|`Action.type`|`ServiceInfoResponseAction.Type`|Picklist|1.1|CDS specifications of `Action`attributes.|
|`Action.description`|`ServiceInfoResponseAction.Description`|String Plus Clob|1.1|CDS specifications of `Action`attributes.|
|`Action.resource`|`ServiceInfoResponseAction.Context`|String Plus Clob|0.1|CDS specifications of `Action`attributes.|
|`Action.resourceId`|`ServiceInfoResponseAction.ContextIdentifier`|Text|0.1|CDS specifications of `Action`attributes.|
|`Card.overrideReasons`|`ServiceInfoRespOvrideOpt`|Object|0.M|N/A|
|`Source.label`|`ServiceInformationResponse.ReferenceSourceName`|String|0.1|CDS specifications of `Source`attributes.|
|`Source.url`|`ServiceInformationResponse.ReferenceSourceUrl`|URL|0.1|CDS specifications of `Source`attributes.|
|`Source.icon`|`ServiceInformationResponse.ReferenceSourceIconUrl`|URL|0.1|CDS specifications of `Source`attributes.|
|`Source.topic`|`ServiceInformationResponse.ReferenceSourceCategoryCodeId`|Lookup: Code Set|0.1|CDS specifications of `Source`attributes.|
|`response.type`|`ServiceInformationResponse.ResponseSubtype`|Picklist|0.1|N/A|
|`response.focus`|`ServiceInformationResponse.FocusType`|Multi-picklist|0.M|N/A|
|`response.engagement`|`ServiceInformationResponse.ResponseEngagementStatus`|Picklist|0.1|N/A|
|`response.coverageInfo.covered`|`ServiceInfoResponseCoverage.CoverageIndicator`|Picklist|0.1|N/A|
|`response.coverageInfo.paNeeded`|`ServiceInfoResponseCoverage.PreapprovalRequirementInd`|Picklist|0.1|N/A|
|`response.coverageInfo.docNeeded`|`ServiceInfoResponseCoverage.RequiredDocumentationType`|Picklist|0.1|N/A|
|`response.coverageInfo.infoNeeded`|`ServiceInfoResponseCoverage.RequiredAddlInfoType`|Picklist|0.1|N/A|
|`response.coverageInfo.assertionId`|`ServiceInfoResponseCoverage.CoverageAssertionIdentifier`|Picklist|0.1|N/A|
|`response.coverageInfo.satisfiedId`|`ServiceInfoResponseCoverage.PreapprovalIdentifier`|String|0.1|N/A|
|`response.coverageInfo.businessLine`|`ServiceInfoResponseCoverage.CoveragePlanTypeId`|Lookup: Code Set, Code Set Bundle|0.1|N/A|

