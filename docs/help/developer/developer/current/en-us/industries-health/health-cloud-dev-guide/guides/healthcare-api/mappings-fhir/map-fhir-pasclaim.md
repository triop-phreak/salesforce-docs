---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f823303b35936a17bc047dd7efb5bfc9b1d2ee888cdde025e3a62c93d99f55ae
title: PASClaim
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-fhir/map-fhir-pasclaim.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/map-fhir-pasclaim.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a19055d403ccfd4784c9d374f26c00bbc3a00c63b1e7db64df88537f679b8f9
products:
  - Health
---

# PASClaim

The PASClaim FHIR resource maps to the CareDiagnosis, CareRequest, CareRequestDrug, CareRequestItem, CareRequestReviewer, and Identifier obejcts.

## FHIR V4.0 - Utilization Management Data Model Mapping

Here’s how the fields defined by FHIR for [PASClaim](https://build.fhir.org/ig/HL7/davinci-pas/StructureDefinition-profile-claim.html) map to the fields in Salesforce.

|PASCLAIM element|Salesforce Field|Type|Salesforce Cardinality|Notes|
|----------------|----------------|----|:--------------------:|-----|
|`identifier`|`Identifier`|Object|0.M|The identifier information for a PAS claim is represented as `Identifier` records that reference the CareRequestItem and CareRequestDrug record using their `Identifier​.Parent​RecordId` field.|
|`related`|`CareRequest. ReferenceCareRequestCase`|Lookup: Case|0.1|N/A|
|`diagnosis`|`CareDiagnosis`|Object|0.M|N/A|
|`item.requestType`|`CareRequestItem.RequestType`|Picklist|0.1|N/A|
|`item.productOrService`|`CareRequestItem.ProcedureCodeSetId`|Lookup: Code Set|N/A|N/A|
|`item.modifier`|`CareRequestItem.Modifier`|String|0.1|N/A|
|`item.servicedPeriod`|`CareRequestItem.RequestedServiceStartDate`|Date|0.1|Since Salesforce doesn’t natively support the period data type, `item.servicedPeriod` is flattened into a set of rquested service start date and requested service end date fields.|
|`item.servicedPeriod`|`CareRequestItem.RequestedServiceEndDate`|Date​|0.1|Since Salesforce doesn’t natively support the period data type, `item.servicedPeriod` is flattened into a set of rquested service start date and requested service end date fields.|
|`item.extension-itemPreAuthIssueDate`|`CareRequestItem.DecisionDate`|Date|0.1|N/A|
|`item.location[x]:locationCodeableConcept`|`CareRequestItem.ServicingFacility`|Look​up: Servicing Facility|0.1|While FHIR defines `item.location[x]:locationCodeableConcept` as a codeable concept, the Salesforce implementation is a lookup to the Servicing Facility object.|
|`Item.extension-requestedService.ServiceRequest.performer`|`CareRequestItem.ServicingProvider`|Lookup: Healthcare Provider|0.1|Since Salesforce doesn’t natively support the period data type, `CommunicationRequest.​occurrence` is flattened into a set of occurrence start date time and occurrence end date time fields.|
|`item.extension-requestedService.ServiceRequest.identifier`|`CareRequestItem.Identifier`|Object|0.M|N/A|
|`item.extension-requestedService.ServiceRequest.category`|`CareRequestItem.ServiceCategoryCode`|String|0.1|N/A|
|`item.extension-requestedService.ServiceRequest.status`|`CareRequestItem.Status`|Picklist|0.1|N/A|
|`item.extension-requestedService.ServiceRequest.priority`|`CareRequestItem.Priority`|Picklist|0.1|N/A|
|`item.extension-requestedService.ServiceRequest.code`|`CareRequestItem.ProcedureCodesetId`|Lookup: Code Set|0.1|N/A|
|`item.extension-requestedService.ServiceRequest.quantity[x]`|`CareRequestItem.Quantity`|Number|0.1|N/A|
|`item.extension-requestedService.ServiceRequest.quantity[x]`|`CareRequestItem.UnitOfMeasure`|Lookup: Unit of Measure|0.1|N/A|
|`item.extension-requestedService.ServiceRequest.occurrence[x]`|`CareRequestItem.RequestedServiceStartDate`|Date|0.1|N/A|
|`item.extension-requestedService.ServiceRequest.occurrence[x]`|`CareRequestItem.RequestedServiceEndDate`|Date|0.1|N/A|
|`item.extension-requestedService.ServiceRequest.authoredOn`|`CareRequestItem.DecisionDate`|Date|0.1|N/A|
|`item.extension-requestedService.ServiceRequest.reasonCode`|`CareRequestItem.ReasonCode`|Lookup: Code Set|0.1|N/A|
|`item.extension-requestedService.ServiceRequest.note`|`CareRequestReviewer`|Object|0.M|N/A|
|`item.extension-authorizationNumber`|`CareRequestDrug.AuthApprovalIdentifier`|String|0.1|N/A|
|`item.extension-administrationReferenceNumber`|`CareRequestDrug.AuthorizationReIdentifier`|String|0.1|N/A|
|`item.location[x]:locationCodeableConcept`|`CareRequestDrug.ServicingFacility`|Lookup: Servicing Facility|0.1|N/A|
|`Item.extension-requestedService.ServiceRequest.performer`|`CareRequestDrug.ServicingProvider`|Lookup: Healthcare Provider|0.1|N/A|
|`MedicationRequest.Identifier`|`Identifier`|Object|0.M|N/A|
|`MedicationRequest.status`|`CareRequestDrug.Status`|Picklist|0.1|N/A|
|`MedicationRequest.statusReason`|`CareRequestDrug.StatusReason`|Picklist|0.1|N/A|
|`MedicationRequest.intent`|`CareRequestDrug.RequestType`|Picklist|0.1|N/A|
|`MedicationRequest.category`|`CareRequestDrug.DrugAdministrationSetting`|String|0.1|N/A|
|`MedicationRequest.priority`|`CareRequestDrug.Priority`|Picklist|0.1|N/A|
|`MedicationRequest.medication[x]`|`CareRequestDrug.MedicationRefObjectId`|Lookup: Medication Request|0.1|N/A|
|`MedicationRequest.authoredOn`|`CareRequestDrug.PrescriptionDate`|Date|0.1|N/A|
|`MedicationRequest.reasonCode`|`CareRequestDrug.CinicalDeterminationReasonId`|Lookup: Code est|0.1|N/A|

