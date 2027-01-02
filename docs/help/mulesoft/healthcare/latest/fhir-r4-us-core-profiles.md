---
product: Healthcare
version: 2.24
is-latest-version: true
---

# FHIR R4 US Core Profile

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The MuleSoft Accelerator for Healthcare provides a library of United States Core Data for
Interoperability (USCDI) and FHIR R4 resources to help healthcare developers adhere to
interoperability needs and jumpstart the development of healthcare digital transformation
initiatives.

You can also use the
[FHIR Error API Policy](https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-error-policy/)
to capture error responses and format them in an FHIR OperationOutcome-compliant format, since
Anypoint Platform’s out-of-the-box (OOTB) policies do not provide error messages in an
FHIR-compliant format. This policy can also be used with other OOTB API policies provided in
Anypoint Platform, such as OAuth or JWT.

For the list of all FHIR R4 assets, please refer to [this link](fhir-r4-resources).

## USCDI Core Profile Asset list

_API specifications, data types, and libraries built to meet compliance with FHIR R4 USCDI Core
Profile standards._

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Module</th><th>Library</th><th>API specification</th></tr></thead><tbody><tr><td><p>Data Types</p></td><td><p><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-commons-library/">FHIR R4 Common Library</a> <a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-resource-types-library/">Resource Types Library</a></p></td><td><p>NA</p></td></tr><tr><td><p>Foundation</p></td><td><p><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-documentreference-library/">DocumentReference Library</a></p></td><td><p><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-documentreference-api/">DocumentReference API</a></p></td></tr><tr><td><p>Security</p></td><td><p><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-provenance-library/">Provenance Library</a></p></td><td><p><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-provenance-api/">Provenance API</a></p></td></tr><tr><td><p>Conformance</p></td><td><p><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-capabilitystatement-library/">CapabilityStatement Library</a></p></td><td><p><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-capabilitystatement-api/">CapabilityStatement API</a></p></td></tr><tr><td><p>Administration</p></td><td><p><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-us-core-patient-library/">Patient Library</a> <a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-practitioner-library/">Practitioner Library</a> <a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-practitionerrole-library/">PractitionerRole Library</a> <a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-device-library/">Device Library</a> <a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-organization-library/">Organization Library</a> <a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-location-library/">Location Library</a> <a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-careteam-library/">CareTeam Library</a> <a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-encounter-library/">Encounter Library</a></p></td><td><p><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-us-core-patient-api/">Patient API*</a> <a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-practitioner-api/">Practitioner API</a> <a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-practitionerrole-api/">PractitionerRole API</a> <a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-device-api/">Device API</a> <a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-organization-api/">Organization API</a> <a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-location-api/">Location API</a> <a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-careteam-api/">CareTeam API</a> <a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-encounter-api/">Encounter API</a></p></td></tr><tr><td><p>Clinical</p></td><td><p><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-us-core-allergyintolerance-library/">AllergyIntolerance Library</a> <a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-careplan-library/">CarePlan Library</a> <a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-goal-library/">Goal Library</a> <a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-procedure-library/">Procedure Library</a> <a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-us-core-condition-library/">Condition Library</a></p></td><td><p><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-us-core-allergyintolerance-api/">AllergyIntolerance API*</a> <a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-careplan-api/">CarePlan API</a> <a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-goal-api/">Goal API</a> <a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-procedure-api/">Procedure API</a> <a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-us-core-condition-api/">Condition API</a></p></td></tr><tr><td><p>Diagnostics</p></td><td><p><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-us-core-observation-library/">Observation Library</a> <a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-diagnosticreport-library/">DiagnosticReport Library</a></p></td><td><p><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-us-core-observation-api/">Observation API*</a> <a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-diagnosticreport-api/">DiagnosticReport API</a></p></td></tr><tr><td><p>Medications</p></td><td><p><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-immunization-library/">Immunization Library</a> <a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medication-library/">Medication Library</a> <a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicationrequest-library/">MedicationRequest Library</a></p></td><td><p><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-immunization-api/">Immunization API</a> <a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medication-api/">Medication API</a> <a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicationrequest-api/">MedicationRequest API</a></p></td></tr></tbody></table>

_APIs marked with `*` have both FHIR R4 and US Core-specific Library and API specification
available._

## See Also

- [FHIR R4 Resources List](fhir-r4-resources)

- [MuleSoft Accelerator for Healthcare](./)
