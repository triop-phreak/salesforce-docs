---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 598e0d73ac9af8f75b757c6e53732bc564662e26f62e0c93d63d1e2c51ac1e0f
title: DTRMetricData
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-fhir/map-fhir-dtrmetricdata.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/map-fhir-dtrmetricdata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90deba96c36c502b7cbb50f6175467c3a782d60b091397c89dff82b1faa42376
products:
  - Health
---

# DTRMetricData

The DTRMetricData FHIR resource maps to the ServiceInformationRequest, ServiceInfoRequestDetail, ServiceInfoRequestOperation, andServiceInfoResponseCoverageobjects.

## FHIR V4.0 - Documentation Templates and Rules Data Model Mapping

Here’s how the fields defined by FHIR for [DTRMetricData](https://build.fhir.org/ig/HL7/davinci-dtr/StructureDefinition-DTRMetricData-definitions.html) map to the fields in Salesforce.

|DTRMetricdata element|Salesforce Field|Type|Salesforce Cardinality|Notes|
|---------------------|----------------|----|:--------------------:|-----|
|`source`|`ServiceInformationRequest.SourceType`|Picklist|1.1|N/A|
|`sofApp`|`ServiceInformationRequest.ApplicationUrl`|URL|0.1|N/A|
|`providerId`|`ServiceInformationRequest.RequesterStandardIdentifier`|Lookup: Identifier|1.1|N/A|
|`groupId`|`ServiceInformationRequest.RequesterOrgStdIdentifier`|Lookup: Identifier|1.1|N/A|
|`payerId`|`ServiceInformationRequest.RecipientOrgIdentifier`|Lookup: Identifier|1.1|N/A|
|`orderItem`|`ServiceInfoRequestDetail.DetailType`|Picklist|1.1|Select Order Detail as the picklist value in DetailType.|
|`assertion.Id`|`ServiceInfoRequestDetail.DetailType`|Picklist|1.1|Select Assertion Identifier as the picklist value in DetailType.|
|`assertion.Id`|`ServiceInfoRequestDetail.DetailValue`|String|0.1|Enter the assertion ID in Detail Value when the detail type is Assertion Identifier.|
|`action.detail`|`ServiceInfoRequestOperation.OperationType`| |1.1|N/A|
|`action.questionnaire`|`ServiceInfoRequestOperation.QuestionnaireUrl`|URL|0.1|N/A|
|`action.requestTime`|`ServiceInfoRequestOperation.InitiatedDateTime`|DateTime|1.1|N/A|
|`action.responseTime`|`ServiceInfoRequestOperation.ResponseDateTime`|DateTime|0.1|N/A|
|`action.httpResponse`|`ServiceInfoRequestOperation.ResponseStatusCode`|Integer|0.1|N/A|
|`issue`|`ServiceInfoRequestDetail.DetailType`|Picklist|0.M|Select Issue as the picklist value for DetailType.|
|`issue.code`|`ServiceInfoRequestDetail.DetailCodeType`|Picklist|1.1|N/A|
|`issue.details`|`ServiceInfoRequestDetail.DetailCode`|Lookup: Code Set, Code Set Bundle|0.1|N/A|
|`doc.Reason`|`ServiceInformationRequest.DocRequiredReasonType`|Multi-select Picklist|0.M|N/A|
|`launchMode`|`ServiceInformationRequest.ContextType`|Picklist|0.1|N/A|
|`coverageInfo.covered`|`ServiceInfoResponseCoverage.CoverageIndicator`|Picklist|0.1|N/A|
|`coverageInfo.paNeeded`|`ServiceInfoResponseCoverage.PreapprovalRequirementInd`|Picklist|0.1|N/A|
|`coverageInfo.docNeeded`|`ServiceInfoResponseCoverage.RequiredDocumentationType`|Picklist|0.1|N/A|
|`coverageInfo.infoNeeded`|`ServiceInfoResponseCoverage.RequiredAddlInfoType`|Picklist|0.1|N/A|
|`coverageInfo.assertionId`|`ServiceInfoResponseCoverage.CoverageAssertionIdentifier`|Picklist|0.1|N/A|
|`coverageInfo.satisfiedId`|`ServiceInfoResponseCoverage.PreapprovalIdentifier`|String|0.1|N/A|
|`coverageInfo.businessLine`|`ServiceInfoResponseCoverage.CoveragePlanTypeId`|Lookup: Code Set, Code Set Bundle|0.1|N/A|

