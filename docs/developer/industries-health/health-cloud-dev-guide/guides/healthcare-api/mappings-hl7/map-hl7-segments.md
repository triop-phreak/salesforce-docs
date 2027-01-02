---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd621484918966a211bdeb3c4c0db3c55a3fa5e119974417d39eaaa30e72f7bc
title: HL7 v2.3 Segments Supported in Salesforce Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-hl7/map-hl7-segments.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-hl7-segments.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 382c36d5638a90fc3ebf5aed13030408e5f5864c1fc3ea5de3ce26b9dd86e521
products:
  - Life Sciences
---

# HL7 v2.3 Segments Supported in Salesforce Standard Objects

Salesforce Standard objects support the following segments in HL7 v2.3.

-   **[AL1 - Patient Allergy Information](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/mappings-hl7/map-hl7-al1.md)**  


    The Patient Allergy Information (AL1) HL7 segment maps to the `AllergyIntolerance` object in Salesforce.

-   **[OBR - Observation Request Segment](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/mappings-hl7/map-hl7-obr.md)**  


    The Observation Request Segment (OBR) HL7 segment maps primarily to the `ClinicalServiceRequest`, `DiagnosticSummary`, and `PatientMEdicalProcedure` objects in Salesforce.

-   **[OBX - Observation Segment](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/mappings-hl7/map-hl7-obx.md)**  


    The Observation Segment (OBX) HL7 segment maps to the `CareObservation` object in Salesforce.

-   **[ORC - Common Order Segment](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/mappings-hl7/map-hl7-orc.md)**  


    The Common Order Segment (ORC) HL7 segment maps primarily to the `ClinicalServiceRequest` and `MedicationRequest` objects in Salesforce.

-   **[PID - Patient Identification](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/mappings-hl7/map-hl7-pid.md)**  


    The Patient Identification (PID) HL7 segment maps to the `ContactPointPhone` object in Salesforce.

-   **[PV1 - Patient Visit](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/mappings-hl7/map-hl7-pv1.md)**  


    The Patient Visit (PV1) HL7 segment maps to the `Encounter` object, among other objects in Salesforce.

-   **[PV2 - Patient Visit - Additional Information](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/mappings-hl7/map-hl7-pv2.md)**  


    The Patient Visit - Additional Information (PV2) HL7 segment maps primarily to the `ClinicalEncounter` object in Salesforce.

-   **[RXA - Pharmacy Administration Segment](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/mappings-hl7/map-hl7-rxa.md)**  


    The Pharmacy Administration Segment (RXA) HL7 segment maps primarily to the `PatientImmunization` and `Medication` objects in Salesforce.

-   **[RXC - Pharmacy Component Order Segment](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/mappings-hl7/map-hl7-rxc.md)**  


    The Pharmacy Component Order Segment (RXC) HL7 segment maps to the `Medication` and `MedicationRequest`objects in Salesforce.

-   **[RXE - Pharmacy Encoded Order Segment](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/mappings-hl7/map-hl7-rxe.md)**  


    The Pharmacy Encoded Order Segment (RXE) HL7 segment maps primarily to the `Medication` object in Salesforce.

-   **[RXR - Pharmacy Route Segment](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/mappings-hl7/map-hl7-rxr.md)**  


    The Pharmacy Route Segment (RXR) HL7 segment maps primarily to the `PatientImmunization` and `PatientMedicationDosage` objects in Salesforce.


